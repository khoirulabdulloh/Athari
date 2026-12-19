import { useSyncExternalStore } from 'react'
import { seedReviews } from './reviewsSeed'
import { emit, fail, getMakerById, getOrders, isPublic, isUnclaimed, canEditMaker, ok, subscribe } from './repository'
import type { Actor, RepoResult } from './repository'
import { isArray, isObject, loadJson, saveJson } from '../lib/storage'
import { LIMITS, clean, stripInvisible } from '../lib/validate'
import type { Lang, Review } from '../types'

// Reviews data layer. Permission checks live HERE (same rule as repository.ts): the UI only hides buttons.

export const REVIEWS_KEY = 'athari.reviews.v1'
export const REVIEW_MIN = 10
export const REVIEW_MAX = 600
export const REPLY_MAX = 400

const isIso = (v: unknown): v is string => typeof v === 'string' && v.length <= 40 && !Number.isNaN(Date.parse(v))
const isTranslations = (v: unknown): boolean =>
  v === undefined || (isObject(v) && Object.values(v).every((x) => typeof x === 'string' && x.length <= REVIEW_MAX * 2) && Object.keys(v).every((k) => k === 'en' || k === 'ar'))

/** Strict shape check for one stored review. Anything else is dropped. */
function isReview(v: unknown): v is Review {
  if (!isObject(v)) return false
  const reply = v.reply
  return (
    typeof v.id === 'string' && v.id.length <= 80 &&
    typeof v.makerId === 'string' && v.makerId.length <= 80 &&
    typeof v.authorId === 'string' && v.authorId.length <= 80 &&
    typeof v.authorName === 'string' && v.authorName.length <= LIMITS.name * 2 &&
    (v.authorNameAr === undefined || (typeof v.authorNameAr === 'string' && v.authorNameAr.length <= LIMITS.name * 2)) &&
    typeof v.rating === 'number' && Number.isInteger(v.rating) && v.rating >= 1 && v.rating <= 5 &&
    typeof v.text === 'string' && v.text.length >= 1 && v.text.length <= REVIEW_MAX &&
    isTranslations(v.translations) &&
    isIso(v.createdAt) &&
    (v.updatedAt === undefined || isIso(v.updatedAt)) &&
    (v.editedAfterReply === undefined || typeof v.editedAfterReply === 'boolean') &&
    typeof v.verifiedOrder === 'boolean' &&
    (v.status === 'visible' || v.status === 'hidden') &&
    (reply === undefined ||
      (isObject(reply) && typeof reply.text === 'string' && reply.text.length >= 1 && reply.text.length <= REPLY_MAX * 2 && isIso(reply.createdAt) && isTranslations(reply.translations)))
  )
}

/** Stored list when it is a valid array; the sample reviews when nothing is stored yet or the data is corrupt. */
function loadReviews(): Review[] {
  const stored = loadJson<unknown[] | null>(REVIEWS_KEY, null, (v): v is unknown[] => isArray(v))
  if (stored === null) return seedReviews
  const seen = new Set<string>()
  const valid = stored.filter(isReview).filter((r) => (seen.has(r.id) ? false : (seen.add(r.id), true)))
  // A partly corrupt list keeps its valid items; a list with nothing usable falls back to the samples.
  if (valid.length === 0 && stored.length > 0) return seedReviews
  return valid
}

let state: Review[] = loadReviews()

function commit(next: Review[]): boolean {
  if (!saveJson(REVIEWS_KEY, next)) return false
  state = next
  emit()
  return true
}

export const getReviews = (): Review[] => state
export const useReviews = (): Review[] => useSyncExternalStore(subscribe, getReviews)

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === null || e.key === REVIEWS_KEY) {
      state = loadReviews()
      emit()
    }
  })
}

// ---------- reading helpers

/** True when the buyer has an order with this maker that the maker confirmed or fulfilled. */
export function hasVerifiedOrder(authorId: string, makerId: string): boolean {
  return getOrders().some((o) => o.customerId === authorId && (o.statusByMaker[makerId] === 'confirmed' || o.statusByMaker[makerId] === 'fulfilled'))
}

/** Computed from the author's CURRENT orders at render time. Sample reviews never get the badge. */
export const showsVerified = (r: Review): boolean => r.authorId !== 'seed' && hasVerifiedOrder(r.authorId, r.makerId)

export interface RatingStats {
  count: number
  average: number
  /** Index 0 is one star, index 4 is five stars. */
  distribution: [number, number, number, number, number]
}

export function ratingStats(reviews: Review[], makerId: string): RatingStats {
  const dist: RatingStats['distribution'] = [0, 0, 0, 0, 0]
  let sum = 0
  let count = 0
  for (const r of reviews) {
    if (r.makerId !== makerId || r.status !== 'visible') continue
    dist[r.rating - 1]++
    sum += r.rating
    count++
  }
  return { count, average: count ? sum / count : 0, distribution: dist }
}

export const visibleReviewsFor = (reviews: Review[], makerId: string): Review[] =>
  reviews.filter((r) => r.makerId === makerId && r.status === 'visible').sort((a, b) => b.createdAt.localeCompare(a.createdAt))

export const reviewText = (r: Review, lang: Lang): string => r.translations?.[lang] ?? r.text
export const replyText = (r: Review, lang: Lang): string => r.reply?.translations?.[lang] ?? r.reply?.text ?? ''

// ---------- writing

/** Trims, strips control characters (keeping line breaks) and collapses blank runs. */
export function cleanReviewText(value: string, max: number): string {
  return stripInvisible(value)
    .replace(/\r/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max)
}

export interface ReviewInput {
  rating: number
  text: string
  /** Display name of the account, taken from the logged-in user by the caller. */
  authorName: string
}

/** Only logged-in customers post. One review per customer per maker: posting again edits it. */
export function postReview(actor: Actor | null, makerId: string, input: ReviewInput): RepoResult<Review> {
  if (actor?.role !== 'customer') return fail('forbidden')
  const maker = getMakerById(makerId)
  if (!maker) return fail('notFound')
  if (!isPublic(maker)) return fail('forbidden')
  if (isUnclaimed(maker)) return fail('unclaimed')
  const text = cleanReviewText(input.text, REVIEW_MAX)
  const rating = input.rating
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || text.length < REVIEW_MIN) return fail('invalid')
  const authorName = clean(input.authorName, LIMITS.name) || 'Customer'
  const verifiedOrder = hasVerifiedOrder(actor.id, makerId)
  const now = new Date().toISOString()
  const existing = state.find((r) => r.makerId === makerId && r.authorId === actor.id)
  if (existing) {
    // Editing keeps the moderation status (a hidden review stays hidden) and keeps the maker's reply, flagged as older than the edit.
    const changed = existing.rating !== rating || existing.text !== text
    const edited: Review = { ...existing, rating, text, translations: undefined, authorName, verifiedOrder, updatedAt: now, editedAfterReply: existing.reply ? existing.editedAfterReply || changed : undefined }
    if (!commit(state.map((r) => (r.id === existing.id ? edited : r)))) return fail('storage')
    return ok(edited)
  }
  const review: Review = {
    id: `r-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    makerId,
    authorId: actor.id,
    authorName,
    rating,
    text,
    createdAt: now,
    verifiedOrder,
    status: 'visible',
  }
  if (!commit([review, ...state])) return fail('storage')
  return ok(review)
}

/** The author or an admin may delete. */
export function deleteReview(actor: Actor | null, reviewId: string): RepoResult {
  const r = state.find((x) => x.id === reviewId)
  if (!r) return fail('notFound')
  if (!actor || !(actor.role === 'admin' || (actor.role === 'customer' && r.authorId === actor.id))) return fail('forbidden')
  // An author cannot remove a review that moderation hid; only an admin can.
  if (actor.role !== 'admin' && r.status === 'hidden') return fail('forbidden')
  return commit(state.filter((x) => x.id !== reviewId)) ? ok(undefined) : fail('storage')
}

/** Admin only: hide a review from the public or show it again. */
export function setReviewStatus(actor: Actor | null, reviewId: string, status: Review['status']): RepoResult {
  if (actor?.role !== 'admin') return fail('forbidden')
  if (!state.some((x) => x.id === reviewId)) return fail('notFound')
  if (status !== 'visible' && status !== 'hidden') return fail('invalid')
  return commit(state.map((x) => (x.id === reviewId ? { ...x, status } : x))) ? ok(undefined) : fail('storage')
}

/** The owner of the maker adds one reply per review. The review itself cannot be edited by the maker. */
export function replyToReview(actor: Actor | null, reviewId: string, text: string): RepoResult {
  const r = state.find((x) => x.id === reviewId)
  if (!r) return fail('notFound')
  const maker = getMakerById(r.makerId)
  if (actor?.role !== 'maker' || !maker || !canEditMaker(actor, maker)) return fail('forbidden')
  if (r.status !== 'visible' || maker.status !== 'approved') return fail('forbidden')
  if (r.reply) return fail('duplicate')
  const clean_ = cleanReviewText(text, REPLY_MAX)
  if (clean_.length < 2) return fail('invalid')
  return commit(state.map((x) => (x.id === reviewId ? { ...x, reply: { text: clean_, createdAt: new Date().toISOString() } } : x))) ? ok(undefined) : fail('storage')
}
