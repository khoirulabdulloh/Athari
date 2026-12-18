export type Lang = 'en' | 'ar'

/** Every piece of data content that users read is stored in both languages. */
export interface LocalizedText {
  en: string
  ar: string
}

export type Category = 'honey-dates' | 'handicrafts' | 'heritage-food'

export interface CategoryInfo {
  id: Category
  label: LocalizedText
  blurb: LocalizedText
}

export interface Product {
  id: string
  name: LocalizedText
  unit: LocalizedText
  priceAed: number
  description: LocalizedText
}

export interface TimelineEntry {
  year: number
  text: LocalizedText
}

export type MakerStatus = 'approved' | 'pending' | 'rejected' | 'suspended'

export interface Maker {
  id: string
  name: LocalizedText
  owner: LocalizedText
  area: LocalizedText
  category: Category
  tagline: LocalizedText
  /** Origin story as short paragraphs. Fictional sample content. */
  story: LocalizedText[]
  /** Fictional milestones, oldest first. */
  timeline: TimelineEntry[]
  verified: boolean
  /** Only 'approved' makers appear in public lists. */
  status: MakerStatus
  /** Account that owns and may edit this maker. */
  ownerUserId?: string
  /** Contact phone given at registration. Shown to admins only. */
  phone?: string
  accent: string
  /** Square portrait: file name in public/images/makers/, or a data: URL uploaded by the maker. Falls back to the initial avatar. */
  portrait?: string
  /** Landscape cover: file name in public/images/makers/, or a data: URL uploaded by the maker. Falls back to the illustration. */
  cover?: string
  products: Product[]
}

export type TrailStop =
  | { kind: 'maker'; makerId: string; note: LocalizedText }
  | { kind: 'place'; name: LocalizedText; note: LocalizedText }

export interface Trail {
  id: string
  title: LocalizedText
  driveTime: LocalizedText
  bestSeason: LocalizedText
  description: LocalizedText
  stops: TrailStop[]
}

export interface BagLine {
  makerId: string
  productId: string
  qty: number
}

export type Emirate = 'abu-dhabi' | 'dubai' | 'al-ain' | 'al-dhafra'

export type Role = 'customer' | 'maker' | 'admin'

/** User as the rest of the app sees it: never includes the password hash. */
export interface PublicUser {
  id: string
  name: string
  /** Arabic display name, set for the seeded demo accounts so Arabic pages show no English names. */
  nameAr?: string
  email: string
  role: Role
  createdAt: string
  disabled?: boolean
}

export type OrderStatus = 'new' | 'confirmed' | 'fulfilled' | 'declined'

export interface OrderLine {
  makerId: string
  productId: string
  /** Snapshots, so history stays readable if a maker later edits or deletes the product. */
  makerName: LocalizedText
  productName: LocalizedText
  unit: LocalizedText
  qty: number
  priceAed: number
}

export interface PlacedOrder {
  ref: string
  placedAt: string
  customerId: string
  customer: string
  phone: string
  emirate: Emirate
  lines: OrderLine[]
  totalAed: number
  statusByMaker: Record<string, OrderStatus>
}

export interface ToastMessage {
  id: number
  text: string
}
