export type Category = 'honey-dates' | 'handicrafts' | 'heritage-food'

export interface Product {
  id: string
  name: string
  unit: string
  priceAed: number
  description: string
}

export interface Maker {
  id: string
  name: string
  owner: string
  area: string
  category: Category
  tagline: string
  story: string
  verified: boolean
  accent: string
  /** Optional file name in public/images/makers/. Falls back to the illustration when unset or missing. */
  photo?: string
  products: Product[]
}

export type TrailStop =
  | { kind: 'maker'; makerId: string; note: string }
  | { kind: 'place'; name: string; note: string }

export interface Trail {
  id: string
  title: string
  driveTime: string
  bestSeason: string
  description: string
  stops: TrailStop[]
}

export interface BagLine {
  makerId: string
  productId: string
  qty: number
}

export type Emirate = 'Abu Dhabi' | 'Dubai' | 'Al Ain' | 'Al Dhafra'

export interface PlacedOrder {
  ref: string
  placedAt: string
  customer: string
  phone: string
  emirate: Emirate
  lines: { makerName: string; productName: string; unit: string; qty: number; priceAed: number }[]
  totalAed: number
}

export interface ToastMessage {
  id: number
  text: string
}
