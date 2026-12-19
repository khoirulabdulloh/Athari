export type Lang = 'en' | 'ar'

/** Every piece of data content that users read is stored in both languages. */
export interface LocalizedText {
  en: string
  ar: string
}

export type Category = 'honey-dates' | 'handicrafts' | 'heritage-food' | 'cafes'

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

export interface MenuItem {
  name: LocalizedText
  description: LocalizedText
}

export interface MenuSection {
  title: LocalizedText
  items: MenuItem[]
}

export interface TimelineEntry {
  year: number
  text: LocalizedText
}

export type MakerStatus = 'approved' | 'pending' | 'rejected' | 'suspended'

export interface Maker {
  id: string
  name: LocalizedText
  /** Not set for unclaimed listings. */
  owner?: LocalizedText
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
  /** Text-only menu without prices, used by unclaimed café listings. When `menuSample` is true it was written for the demo and is NOT the real menu. */
  menu?: MenuSection[]
  menuSample?: boolean
  /** 'unclaimed': a real place listed from its public Google Maps link, not run by an Athari account. Missing means claimed. */
  listing?: 'claimed' | 'unclaimed'
  /** Photo credit line for owner-provided photos of a real place. */
  photoCredit?: LocalizedText
  /** Map location. Seeded makers have an approximate town-level point; real makers add their own. */
  location?: MakerLocation
  /** Optional link to the maker's own Google Maps listing (validated: https and a Google Maps host). */
  googleMapsUrl?: string
}

export interface MakerLocation {
  /** Both coordinates are missing for listings that only have a Google Maps link. */
  lat?: number
  lng?: number
  address: LocalizedText
  /** True when the point is only a town centre, not the exact premises. */
  approximate: boolean
}

export type ReviewStatus = 'visible' | 'hidden'

export interface Review {
  id: string
  makerId: string
  /** Account id of the buyer, or 'seed' for the fictional sample reviews. */
  authorId: string
  authorName: string
  /** Arabic display name, set for the fictional sample reviewers so Arabic pages show no English names. */
  authorNameAr?: string
  /** Integer 1 to 5. */
  rating: number
  text: string
  /** Only set for the bilingual sample reviews. */
  translations?: Partial<Record<Lang, string>>
  createdAt: string
  updatedAt?: string
  /** True when the author changed the review after the maker had replied. */
  editedAfterReply?: boolean
  /** Set at post time when the author had a confirmed or fulfilled order with this maker; checked again on render. */
  verifiedOrder: boolean
  status: ReviewStatus
  reply?: { text: string; createdAt: string; translations?: Partial<Record<Lang, string>> }
}

export type TrailStop =
  | { kind: 'maker'; makerId: string; note: LocalizedText }
  | { kind: 'place'; name: LocalizedText; note: LocalizedText; /** Id in src/data/places.ts, so the stop can be copied into My Trail. */ placeId?: string }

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
