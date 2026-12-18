import { demoAccounts } from './demoAccounts'
import type { AuthResult, AuthService, RegisterInput } from './types'
import { createMakerForUser } from '../data/repository'
import { isArray, isFiniteNumber, isObject, loadJson, saveJson } from '../lib/storage'
import { LIMITS, clean, isValidEmail, isValidPhone, normaliseEmail } from '../lib/validate'
import type { PublicUser, Role } from '../types'

export const AUTH_KEYS = {
  users: 'athari.users.v1',
  session: 'athari.session.v1',
  throttle: 'athari.auth.throttle.v1',
}

const ITERATIONS = 150_000
const MAX_FAILS = 5
const LOCK_MS = 30_000
const MAX_THROTTLE_ENTRIES = 50
const ROLES: Role[] = ['customer', 'maker', 'admin']

interface StoredUser extends PublicUser {
  salt: string
  hash: string
  iterations: number
}

const toB64 = (buf: ArrayBuffer | Uint8Array): string => {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf)
  let s = ''
  bytes.forEach((b) => (s += String.fromCharCode(b)))
  return btoa(s)
}
const fromB64 = (b64: string): Uint8Array<ArrayBuffer> => {
  try {
    return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
  } catch {
    return new Uint8Array(16)
  }
}

async function derive(password: string, salt: Uint8Array<ArrayBuffer>, iterations: number): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256)
  return toB64(bits)
}

async function hashPassword(password: string): Promise<Pick<StoredUser, 'salt' | 'hash' | 'iterations'>> {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  return { salt: toB64(salt), hash: await derive(password, salt, ITERATIONS), iterations: ITERATIONS }
}

const safeEqual = (a: string, b: string): boolean => {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

/** Strict shape check for one stored user. Invalid entries are dropped. */
const isStoredUser = (u: unknown): u is StoredUser =>
  isObject(u) &&
  typeof u.id === 'string' &&
  typeof u.name === 'string' &&
  typeof u.email === 'string' &&
  typeof u.createdAt === 'string' &&
  ROLES.includes(u.role as Role) &&
  typeof u.salt === 'string' &&
  typeof u.hash === 'string' &&
  Number.isInteger(u.iterations) &&
  (u.iterations as number) >= 1 &&
  (u.iterations as number) <= 1_000_000 &&
  (u.disabled === undefined || typeof u.disabled === 'boolean') &&
  (u.nameAr === undefined || typeof u.nameAr === 'string')

interface ThrottleEntry {
  fails: number
  lockedUntil: number
}

// A Map avoids surprises from keys such as "__proto__". Insertion order doubles as "most recent last".
function loadThrottle(): Map<string, ThrottleEntry> {
  const raw = loadJson<Record<string, unknown>>(AUTH_KEYS.throttle, {}, isObject)
  const map = new Map<string, ThrottleEntry>()
  for (const [email, v] of Object.entries(raw)) {
    if (isObject(v) && isFiniteNumber(v.fails) && isFiniteNumber(v.lockedUntil)) map.set(email, { fails: v.fails, lockedUntil: v.lockedUntil })
  }
  return map
}

function saveThrottle(map: Map<string, ThrottleEntry>) {
  const now = Date.now()
  const entries = [...map].filter(([, e]) => e.fails > 0 || e.lockedUntil > now).slice(-MAX_THROTTLE_ENTRIES)
  saveJson(AUTH_KEYS.throttle, Object.fromEntries(entries))
}

const strip = ({ salt: _s, hash: _h, iterations: _i, ...pub }: StoredUser): PublicUser => pub

export class LocalAuthService implements AuthService {
  private users: StoredUser[] = []
  private listeners = new Set<() => void>()
  private userCache: PublicUser | null = null
  private listCache: PublicUser[] = []
  private initPromise: Promise<void> | null = null
  /** Login attempts run one at a time, so the failure counter cannot be lost to a race. */
  private loginChain: Promise<unknown> = Promise.resolve()

  private emit() {
    this.userCache = this.computeUser()
    this.listCache = this.users.map(strip)
    this.listeners.forEach((l) => l())
  }

  /** Saves first, then updates memory. Returns false when storage refused the write. */
  private commit(next: StoredUser[]): boolean {
    if (!saveJson(AUTH_KEYS.users, next)) return false
    this.users = next
    this.emit()
    return true
  }

  private computeUser(): PublicUser | null {
    const raw = loadJson<Record<string, unknown> | null>(AUTH_KEYS.session, null, isObject)
    const id = raw && typeof raw.userId === 'string' ? raw.userId : undefined
    const u = this.users.find((x) => x.id === id)
    return u && !u.disabled ? strip(u) : null
  }

  /** Loads users from storage and seeds the demo accounts when there are none. */
  private async load(): Promise<void> {
    let users = loadJson<unknown[]>(AUTH_KEYS.users, [], isArray).filter(isStoredUser)
    if (users.length === 0) {
      users = []
      for (const d of demoAccounts) {
        users.push({ id: d.id, name: d.name, nameAr: d.nameAr, email: d.email, role: d.role, createdAt: new Date().toISOString(), ...(await hashPassword(d.password)) })
      }
      saveJson(AUTH_KEYS.users, users)
    } else {
      // Demo accounts created by an earlier version get their Arabic display name.
      users = users.map((u) => {
        const d = demoAccounts.find((x) => x.id === u.id && x.email === u.email)
        return d && !u.nameAr ? { ...u, nameAr: d.nameAr } : u
      })
    }
    this.users = users
    this.emit()
  }

  /** Safe to call many times: seeding happens once. login and register wait for it. */
  init(): Promise<void> {
    if (!this.initPromise) {
      this.initPromise = this.load()
      // Another tab may disable a user, change the session or reset the data: re-evaluate everything.
      window.addEventListener('storage', (e) => {
        if (e.key === null || e.key === AUTH_KEYS.users || e.key === AUTH_KEYS.session) void this.load()
      })
    }
    return this.initPromise
  }

  getUser = () => this.userCache
  listUsers = () => this.listCache

  subscribe = (fn: () => void) => {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  async register(input: RegisterInput): Promise<AuthResult<PublicUser>> {
    await this.init()
    const email = normaliseEmail(input.email)
    const name = clean(input.name, LIMITS.name)
    if (name.length < 2) return { ok: false, error: 'name' }
    if (!isValidEmail(email)) return { ok: false, error: 'invalidEmail' }
    if (input.password.length < 8 || input.password.length > LIMITS.password) return { ok: false, error: 'shortPassword' }
    if (input.password !== input.confirm) return { ok: false, error: 'mismatch' }
    // Defence in depth: admin accounts can never be created through this function.
    const role: Role = input.role === 'maker' ? 'maker' : 'customer'
    if (role === 'maker') {
      const m = input.maker
      if (!m || clean(m.businessName, LIMITS.name).length < 2) return { ok: false, error: 'name' }
      if (clean(m.area, LIMITS.name).length < 2) return { ok: false, error: 'area' }
      if (!isValidPhone(m.phone)) return { ok: false, error: 'phone' }
    }
    if (this.users.some((u) => u.email === email)) return { ok: false, error: 'emailTaken' }
    const user: StoredUser = {
      id: `u-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
      name,
      email,
      role,
      createdAt: new Date().toISOString(),
      ...(await hashPassword(input.password)),
    }
    if (role === 'maker' && input.maker) {
      const res = createMakerForUser({ id: user.id, role }, { name: input.maker.businessName, area: input.maker.area, category: input.maker.category, phone: input.maker.phone, ownerName: name })
      if (!res.ok) return { ok: false, error: 'generic' }
    }
    if (!saveJson(AUTH_KEYS.session, { userId: user.id }) || !this.commit([...this.users, user])) return { ok: false, error: 'generic' }
    return { ok: true, value: strip(user) }
  }

  login(emailRaw: string, password: string): Promise<AuthResult<PublicUser>> {
    const run = this.loginChain.then(() => this.doLogin(emailRaw, password))
    this.loginChain = run.catch(() => undefined)
    return run
  }

  private async doLogin(emailRaw: string, password: string): Promise<AuthResult<PublicUser>> {
    await this.init()
    const email = normaliseEmail(emailRaw)
    const first = loadThrottle().get(email)
    const now = Date.now()
    if (first && first.lockedUntil > now) return { ok: false, error: 'locked', lockedSeconds: Math.ceil((first.lockedUntil - now) / 1000) }

    const user = this.users.find((u) => u.email === email)
    // Hash even for unknown emails so response time does not reveal which emails exist.
    const candidate = await derive(password, user ? fromB64(user.salt) : new Uint8Array(16), user?.iterations ?? ITERATIONS)
    // Read the throttle again right before writing, in case another tab changed it meanwhile.
    const throttle = loadThrottle()
    const entry = throttle.get(email) ?? { fails: 0, lockedUntil: 0 }
    if (!user || !safeEqual(candidate, user.hash)) {
      const fails = entry.fails + 1
      const locked = fails >= MAX_FAILS
      throttle.delete(email)
      throttle.set(email, { fails: locked ? 0 : fails, lockedUntil: locked ? Date.now() + LOCK_MS : 0 })
      saveThrottle(throttle)
      return locked ? { ok: false, error: 'locked', lockedSeconds: LOCK_MS / 1000 } : { ok: false, error: 'badCredentials' }
    }
    throttle.delete(email)
    saveThrottle(throttle)
    if (user.disabled) return { ok: false, error: 'disabled' }
    saveJson(AUTH_KEYS.session, { userId: user.id })
    this.emit()
    return { ok: true, value: strip(user) }
  }

  logout(): void {
    try {
      window.localStorage.removeItem(AUTH_KEYS.session)
    } catch {
      // Ignore storage errors.
    }
    this.emit()
  }

  async changePassword(current: string, next: string, confirm: string): Promise<AuthResult> {
    await this.init()
    const me = this.userCache
    const stored = this.users.find((u) => u.id === me?.id)
    if (!me || !stored) return { ok: false, error: 'forbidden' }
    const candidate = await derive(current, fromB64(stored.salt), stored.iterations)
    if (!safeEqual(candidate, stored.hash)) return { ok: false, error: 'badCredentials' }
    if (next.length < 8 || next.length > LIMITS.password) return { ok: false, error: 'shortPassword' }
    if (next !== confirm) return { ok: false, error: 'mismatch' }
    const h = await hashPassword(next)
    return this.commit(this.users.map((u) => (u.id === me.id ? { ...u, ...h } : u))) ? { ok: true, value: undefined } : { ok: false, error: 'generic' }
  }

  setDisabled(userId: string, disabled: boolean): AuthResult {
    const me = this.userCache
    if (me?.role !== 'admin') return { ok: false, error: 'forbidden' }
    if (userId === me.id) return { ok: false, error: 'forbidden' }
    if (!this.users.some((u) => u.id === userId)) return { ok: false, error: 'notFound' }
    return this.commit(this.users.map((u) => (u.id === userId ? { ...u, disabled } : u))) ? { ok: true, value: undefined } : { ok: false, error: 'generic' }
  }
}
