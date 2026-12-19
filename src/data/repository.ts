import { useSyncExternalStore } from 'react'
import { seedMakers } from './makers'
import { isArray, isFiniteNumber, isObject, loadJson, saveJson } from '../lib/storage'
import { isLat, isLng, safeGoogleMapsUrl } from '../lib/maps'
import { LIMITS, clean, cleanMultiline, fillBoth } from '../lib/validate'
import type { Category, Emirate, LocalizedText, Maker, MakerLocation, MakerStatus, OrderStatus, PlacedOrder, Product, Role } from '../types'

// Data access layer. Today it reads and writes localStorage; a real backend (for example Supabase with row-level
// security) would replace the bodies of these functions. Permission checks live HERE, not only in the UI.
// In this static demo they can still be bypassed with browser dev tools: it is a prototype of the flows, not real security.

export const KEYS = {
  makers: 'athari.makers.v1',
  orders: 'athari.orders.v2',
}

export interface Actor {
  id: string
  role: Role
}

export type RepoError = 'forbidden' | 'notFound' | 'invalid' | 'duplicate' | 'storage' | 'unclaimed'
export type RepoResult<T = void> = { ok: true; value: T } | { ok: false; error: RepoError }

export const ok = <T,>(value: T): RepoResult<T> => ({ ok: true, value })
export const fail = (error: RepoError): RepoResult<never> => ({ ok: false, error })

const listeners = new Set<() => void>()
export const emit = () => listeners.forEach((l) => l())
export const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

const isLocalized = (v: unknown): v is LocalizedText => isObject(v) && typeof v.en === 'string' && typeof v.ar === 'string'
const CATEGORIES: Category[] = ['honey-dates', 'handicrafts', 'heritage-food', 'cafes']
const MAKER_STATUSES: MakerStatus[] = ['approved', 'pending', 'rejected', 'suspended']
const optionalString = (v: unknown) => v === undefined || typeof v === 'string'

const isProduct = (v: unknown): v is Product =>
  isObject(v) && typeof v.id === 'string' && isLocalized(v.name) && isLocalized(v.unit) && isLocalized(v.description) && isFiniteNumber(v.priceAed)

const isLocalizedMax = (v: unknown, max: number): v is LocalizedText => isLocalized(v) && v.en.length <= max && v.ar.length <= max

const isLocation = (v: unknown): v is MakerLocation =>
  isObject(v) &&
  ((v.lat === undefined && v.lng === undefined) || (isLat(v.lat) && isLng(v.lng))) &&
  isLocalizedMax(v.address, LIMITS.short * 2) &&
  typeof v.approximate === 'boolean'

const isMenuItem = (v: unknown) => isObject(v) && isLocalizedMax(v.name, LIMITS.short * 2) && isLocalizedMax(v.description, LIMITS.short * 4)
const isMenuSection = (v: unknown) => isObject(v) && isLocalizedMax(v.title, LIMITS.short * 2) && isArray(v.items) && v.items.length <= 60 && v.items.every(isMenuItem)

/** Strict shape check for one stored maker. Anything that does not match is dropped, so the seed data is used instead. */
function isMaker(v: unknown): v is Maker {
  return (
    isObject(v) &&
    typeof v.id === 'string' &&
    isLocalizedMax(v.name, LIMITS.name * 2) &&
    (v.owner === undefined || isLocalizedMax(v.owner, LIMITS.name * 2)) &&
    (v.photoCredit === undefined || isLocalizedMax(v.photoCredit, LIMITS.short * 2)) &&
    (v.listing === undefined || v.listing === 'claimed' || v.listing === 'unclaimed') &&
    isLocalizedMax(v.area, LIMITS.name * 2) &&
    isLocalizedMax(v.tagline, LIMITS.short * 2) &&
    CATEGORIES.includes(v.category as Category) &&
    MAKER_STATUSES.includes(v.status as MakerStatus) &&
    typeof v.verified === 'boolean' &&
    typeof v.accent === 'string' &&
    optionalString(v.ownerUserId) &&
    optionalString(v.phone) &&
    optionalString(v.portrait) &&
    optionalString(v.cover) &&
    (v.googleMapsUrl === undefined || (typeof v.googleMapsUrl === 'string' && safeGoogleMapsUrl(v.googleMapsUrl) !== null)) &&
    (v.location === undefined || isLocation(v.location)) &&
    isArray(v.story) &&
    v.story.every(isLocalized) &&
    isArray(v.timeline) &&
    v.timeline.every((e) => isObject(e) && isFiniteNumber(e.year) && isLocalized(e.text)) &&
    isArray(v.products) &&
    v.products.every(isProduct) &&
    (v.menu === undefined || (isArray(v.menu) && v.menu.length <= 20 && v.menu.every(isMenuSection))) &&
    (v.menuSample === undefined || typeof v.menuSample === 'boolean')
  )
}

function loadMakers(): Maker[] {
  try {
    // Migrate the old category id before validation so saved makers are kept.
    const raw = loadJson<unknown[]>(KEYS.makers, [], isArray).map((m) =>
      m && typeof m === 'object' && (m as { category?: unknown }).category === 'local-business' ? { ...m, category: 'cafes' } : m,
    )
    const stored = raw.filter(isMaker)
    const byId = new Map(stored.map((m) => [m.id, m]))
    // A saved copy overrides its seed maker, but fields added to the seed later (the sample menus) are filled in from the seed.
    const merged = seedMakers.map((s) => {
      const st = byId.get(s.id)
      return st ? { ...st, menu: st.menu ?? s.menu, menuSample: st.menuSample ?? s.menuSample } : s
    })
    return [...merged, ...stored.filter((m) => !seedMakers.some((s) => s.id === m.id))]
  } catch {
    return seedMakers
  }
}

let makersState: Maker[] = loadMakers()

/** Writes first and only then updates memory, so a full or blocked storage never shows a change that was not saved. */
function commitMakers(next: Maker[]): boolean {
  if (!saveJson(KEYS.makers, next)) return false
  makersState = next
  emit()
  return true
}

export const getMakers = (): Maker[] => makersState
export const getMakerById = (id: string | undefined): Maker | undefined => makersState.find((m) => m.id === id)
export const isPublic = (m: Maker | undefined): m is Maker => !!m && m.status === 'approved'
export const makerOf = (userId: string): Maker | undefined => makersState.find((m) => m.ownerUserId === userId)

export const isUnclaimed = (m: Maker | undefined): boolean => m?.listing === 'unclaimed'

/** Unclaimed listings have no owner account: only admins edit them. */
export function canEditMaker(actor: Actor | null, maker: Maker | undefined): boolean {
  return !!actor && !!maker && (actor.role === 'admin' || (actor.role === 'maker' && !isUnclaimed(maker) && maker.ownerUserId === actor.id))
}
/** Approved makers are public. Others are visible only to their owner and to admins. */
export function canViewMaker(actor: Actor | null, maker: Maker | undefined): boolean {
  return !!maker && (maker.status === 'approved' || canEditMaker(actor, maker))
}

export function useMakers() {
  const all = useSyncExternalStore(subscribe, getMakers)
  return { all, approved: all.filter((m) => m.status === 'approved') }
}

function update(id: string, fn: (m: Maker) => Maker): RepoResult {
  return commitMakers(makersState.map((m) => (m.id === id ? fn(m) : m))) ? ok(undefined) : fail('storage')
}

// ---------- makers

export interface NewMakerInput {
  name: string
  area: string
  category: Category
  phone: string
  ownerName: string
}

/** Creates a pending maker profile for a maker account. One profile per account. */
export function createMakerForUser(actor: Actor, input: NewMakerInput): RepoResult<Maker> {
  if (actor.role !== 'maker') return fail('forbidden')
  if (makerOf(actor.id)) return fail('duplicate')
  const name = clean(input.name, LIMITS.name)
  const area = clean(input.area, LIMITS.name)
  if (name.length < 2 || area.length < 2) return fail('invalid')
  const text = (s: string): LocalizedText => ({ en: s, ar: s })
  const maker: Maker = {
    id: `m-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    name: text(name),
    owner: text(clean(input.ownerName, LIMITS.name)),
    area: text(area),
    category: input.category,
    tagline: text(''),
    story: [],
    timeline: [],
    verified: false,
    status: 'pending',
    ownerUserId: actor.id,
    phone: clean(input.phone, LIMITS.phone),
    accent: '#4f6b4a',
    products: [],
  }
  if (!commitMakers([...makersState, maker])) return fail('storage')
  return ok(maker)
}

export interface ProfilePatch {
  name: LocalizedText
  tagline: LocalizedText
  story: LocalizedText
  area: LocalizedText
  category: Category
}

export function updateMakerProfile(actor: Actor | null, makerId: string, patch: ProfilePatch): RepoResult {
  const maker = getMakerById(makerId)
  if (!maker) return fail('notFound')
  if (!canEditMaker(actor, maker)) return fail('forbidden')
  const name = fillBoth(patch.name, LIMITS.name)
  const area = fillBoth(patch.area, LIMITS.name)
  if (name.en.length < 2 || area.en.length < 2) return fail('invalid')
  const paras = (v: string) => cleanMultiline(v, LIMITS.long).split(/\n{2,}/).map((x) => x.trim()).filter(Boolean)
  const en = paras(patch.story.en)
  const ar = paras(patch.story.ar)
  const story = Array.from({ length: Math.max(en.length, ar.length) }, (_, i) => ({ en: en[i] ?? ar[i] ?? '', ar: ar[i] ?? en[i] ?? '' }))
  return update(makerId, (m) => ({ ...m, name, area, category: patch.category, tagline: fillBoth(patch.tagline, LIMITS.short), story }))
}

export interface LocationPatch {
  /** Empty strings for both coordinates remove the location. */
  lat: number | null
  lng: number | null
  address: LocalizedText
  approximate: boolean
  googleMapsUrl: string
}

/** Owner or admin sets the map location. Coordinates must be finite numbers in range; the listing link must be an allowed Google Maps URL. */
export function updateMakerLocation(actor: Actor | null, makerId: string, patch: LocationPatch): RepoResult {
  const maker = getMakerById(makerId)
  if (!maker) return fail('notFound')
  if (!canEditMaker(actor, maker)) return fail('forbidden')
  const link = patch.googleMapsUrl.trim()
  const safeLink = link === '' ? undefined : safeGoogleMapsUrl(link)
  if (link !== '' && !safeLink) return fail('invalid')
  let location: MakerLocation | undefined
  const address = fillBoth(patch.address, LIMITS.short)
  if (patch.lat !== null || patch.lng !== null) {
    if (!isLat(patch.lat) || !isLng(patch.lng)) return fail('invalid')
    location = { lat: Math.round(patch.lat * 1e6) / 1e6, lng: Math.round(patch.lng * 1e6) / 1e6, address, approximate: patch.approximate }
  } else if (address.en || address.ar) {
    // No coordinates: an address (with the Google Maps link) is still shown on the location card.
    location = { address, approximate: false }
  }
  return update(makerId, (m) => ({ ...m, location, googleMapsUrl: safeLink ?? undefined }))
}

export function setMakerPhoto(actor: Actor | null, makerId: string, kind: 'portrait' | 'cover', dataUrl: string | undefined): RepoResult {
  const maker = getMakerById(makerId)
  if (!maker) return fail('notFound')
  if (!canEditMaker(actor, maker)) return fail('forbidden')
  if (dataUrl !== undefined && (dataUrl.length >= 420_000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(dataUrl))) return fail('invalid')
  return update(makerId, (m) => ({ ...m, [kind]: dataUrl }))
}

export function setMakerStatus(actor: Actor | null, makerId: string, status: MakerStatus): RepoResult {
  if (actor?.role !== 'admin') return fail('forbidden')
  if (!getMakerById(makerId)) return fail('notFound')
  return update(makerId, (m) => ({ ...m, status }))
}

export function setMakerVerified(actor: Actor | null, makerId: string, verified: boolean): RepoResult {
  if (actor?.role !== 'admin') return fail('forbidden')
  if (!getMakerById(makerId)) return fail('notFound')
  return update(makerId, (m) => ({ ...m, verified }))
}

// ---------- products

export interface ProductInput {
  name: LocalizedText
  unit: LocalizedText
  description: LocalizedText
  priceAed: number
}

function cleanProduct(input: ProductInput): Omit<Product, 'id'> | null {
  const name = fillBoth(input.name, LIMITS.name)
  const unit = fillBoth(input.unit, LIMITS.name)
  const description = fillBoth(input.description, LIMITS.short)
  const price = Math.round(input.priceAed * 100) / 100
  if (name.en.length < 2 || unit.en.length < 1 || !(price > 0) || price > 100000) return null
  return { name, unit, description, priceAed: price }
}

export function saveProduct(actor: Actor | null, makerId: string, productId: string | null, input: ProductInput): RepoResult {
  const maker = getMakerById(makerId)
  if (!maker) return fail('notFound')
  if (!canEditMaker(actor, maker)) return fail('forbidden')
  const clean_ = cleanProduct(input)
  if (!clean_) return fail('invalid')
  if (productId === null) {
    const id = `p-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`
    return update(makerId, (m) => ({ ...m, products: [...m.products, { id, ...clean_ }] }))
  }
  if (!maker.products.some((p) => p.id === productId)) return fail('notFound')
  return update(makerId, (m) => ({ ...m, products: m.products.map((p) => (p.id === productId ? { id: p.id, ...clean_ } : p)) }))
}

export function deleteProduct(actor: Actor | null, makerId: string, productId: string): RepoResult {
  const maker = getMakerById(makerId)
  if (!maker) return fail('notFound')
  if (!canEditMaker(actor, maker)) return fail('forbidden')
  return update(makerId, (m) => ({ ...m, products: m.products.filter((p) => p.id !== productId) }))
}

// ---------- orders

const EMIRATES: Emirate[] = ['abu-dhabi', 'dubai', 'al-ain', 'al-dhafra']
const STATUSES: OrderStatus[] = ['new', 'confirmed', 'fulfilled', 'declined']

const isOrderLine = (l: unknown): boolean =>
  isObject(l) &&
  typeof l.makerId === 'string' &&
  typeof l.productId === 'string' &&
  isLocalized(l.makerName) &&
  isLocalized(l.productName) &&
  isLocalized(l.unit) &&
  isFiniteNumber(l.qty) &&
  isFiniteNumber(l.priceAed)

const isOrder = (v: unknown): v is PlacedOrder =>
  isObject(v) &&
  typeof v.ref === 'string' &&
  typeof v.placedAt === 'string' &&
  typeof v.customerId === 'string' &&
  typeof v.customer === 'string' &&
  typeof v.phone === 'string' &&
  EMIRATES.includes(v.emirate as Emirate) &&
  isFiniteNumber(v.totalAed) &&
  isObject(v.statusByMaker) &&
  Object.values(v.statusByMaker).every((st) => STATUSES.includes(st as OrderStatus)) &&
  isArray(v.lines) &&
  v.lines.every(isOrderLine)

const loadOrders = (): PlacedOrder[] => loadJson<unknown[]>(KEYS.orders, [], isArray).filter(isOrder)

let ordersState: PlacedOrder[] = loadOrders()
function commitOrders(next: PlacedOrder[]): boolean {
  if (!saveJson(KEYS.orders, next)) return false
  ordersState = next
  emit()
  return true
}
export const getOrders = (): PlacedOrder[] => ordersState
export function useOrders(): PlacedOrder[] {
  return useSyncExternalStore(subscribe, getOrders)
}

export interface OrderInput {
  customer: string
  phone: string
  emirate: Emirate
  lines: { makerId: string; productId: string; qty: number }[]
}

/** Only customer accounts can place orders. Prices and names are taken from the current catalogue, never from the caller. */
export function placeOrder(actor: Actor | null, input: OrderInput): RepoResult<PlacedOrder> {
  if (actor?.role !== 'customer') return fail('forbidden')
  const customer = clean(input.customer, LIMITS.name)
  if (customer.length < 2 || !EMIRATES.includes(input.emirate)) return fail('invalid')
  const lines: PlacedOrder['lines'] = []
  for (const l of input.lines) {
    const maker = getMakerById(l.makerId)
    const product = maker?.products.find((p) => p.id === l.productId)
    if (isUnclaimed(maker)) return fail('unclaimed')
    const qty = Math.floor(l.qty)
    if (!maker || !isPublic(maker) || !product || qty < 1 || qty > 99) continue
    lines.push({ makerId: maker.id, productId: product.id, makerName: maker.name, productName: product.name, unit: product.unit, qty, priceAed: product.priceAed })
  }
  if (lines.length === 0) return fail('invalid')
  const statusByMaker: Record<string, OrderStatus> = {}
  lines.forEach((l) => {
    statusByMaker[l.makerId] = 'new'
  })
  const order: PlacedOrder = {
    ref: `ATH-${Date.now().toString(36).toUpperCase().slice(-6)}`,
    placedAt: new Date().toISOString(),
    customerId: actor.id,
    customer,
    phone: clean(input.phone, LIMITS.phone),
    emirate: input.emirate,
    lines,
    totalAed: lines.reduce((s, l) => s + l.priceAed * l.qty, 0),
    statusByMaker,
  }
  if (!commitOrders([order, ...ordersState])) return fail('storage')
  return ok(order)
}

/** A maker can change the status of their own part of an order; admins can change any. */
export function setOrderStatus(actor: Actor | null, ref: string, makerId: string, status: OrderStatus): RepoResult {
  const order = ordersState.find((o) => o.ref === ref)
  const maker = getMakerById(makerId)
  if (!order || !maker || !Object.hasOwn(order.statusByMaker, makerId)) return fail('notFound')
  if (!canEditMaker(actor, maker)) return fail('forbidden')
  if (!STATUSES.includes(status)) return fail('invalid')
  return commitOrders(ordersState.map((o) => (o.ref === ref ? { ...o, statusByMaker: { ...o.statusByMaker, [makerId]: status } } : o))) ? ok(undefined) : fail('storage')
}

/** Orders a given maker takes part in, with only that maker's lines. */
export function ordersForMaker(makerId: string): PlacedOrder[] {
  return ordersState.filter((o) => Object.hasOwn(o.statusByMaker, makerId))
}

/** Re-reads everything from localStorage (used when another tab changes the data). */
function reloadAll() {
  makersState = loadMakers()
  ordersState = loadOrders()
  emit()
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === null || e.key === KEYS.makers || e.key === KEYS.orders) reloadAll()
  })
}
