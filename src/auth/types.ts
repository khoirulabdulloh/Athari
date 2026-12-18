import type { Category, PublicUser, Role } from '../types'

export type AuthError =
  | 'invalidEmail'
  | 'shortPassword'
  | 'mismatch'
  | 'emailTaken'
  | 'badCredentials'
  | 'locked'
  | 'disabled'
  | 'name'
  | 'area'
  | 'phone'
  | 'forbidden'
  | 'notFound'
  | 'generic'

export type AuthResult<T = void> = { ok: true; value: T } | { ok: false; error: AuthError; lockedSeconds?: number }

export interface RegisterInput {
  name: string
  email: string
  password: string
  confirm: string
  /** Public registration offers only these two roles. */
  role: Extract<Role, 'customer' | 'maker'>
  maker?: { businessName: string; area: string; category: Category; phone: string }
}

/**
 * The surface the UI uses. LocalAuthService (localStorage) implements it for this demo;
 * a Supabase Auth based service can implement the same interface later.
 */
export interface AuthService {
  init(): Promise<void>
  getUser(): PublicUser | null
  listUsers(): PublicUser[]
  register(input: RegisterInput): Promise<AuthResult<PublicUser>>
  login(email: string, password: string): Promise<AuthResult<PublicUser>>
  logout(): void
  changePassword(current: string, next: string, confirm: string): Promise<AuthResult>
  setDisabled(userId: string, disabled: boolean): AuthResult
  subscribe(fn: () => void): () => void
}
