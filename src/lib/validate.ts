import type { LocalizedText } from '../types'

export const LIMITS = { name: 80, short: 120, long: 1200, phone: 20, email: 120, password: 128 } as const

// Control characters (except tab and line feed), zero-width and invisible characters, and bidi overrides and isolates.
// eslint-disable-next-line no-control-regex
const INVISIBLE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028\u2029\u202a-\u202e\u2060-\u2064\u2066-\u2069\u3164\ufeff]/g

/** Removes control, zero-width and bidi-control characters. */
export const stripInvisible = (value: string): string => value.replace(INVISIBLE, '')

/** Collapses whitespace and cuts to a maximum length. Output is only ever rendered as text, never as HTML. */
export function clean(value: string, max: number): string {
  return stripInvisible(value).replace(/\s+/g, ' ').trim().slice(0, max)
}

/** Keeps line breaks (for stories) but trims and limits length. */
export function cleanMultiline(value: string, max: number): string {
  return stripInvisible(value).replace(/\r/g, '').replace(/[ \t]+/g, ' ').trim().slice(0, max)
}

export function normaliseEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function isValidEmail(email: string): boolean {
  return email.length <= LIMITS.email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
}

export function isValidPhone(v: string): boolean {
  return /^\d{8,15}$/.test(v.replace(/[\s+()-]/g, ''))
}

/** Only in-app hash paths are allowed as a redirect target. */
export function safeNext(next: string | null): string {
  if (!next || !next.startsWith('/') || next.startsWith('//') || next.includes('\\') || /[\u0000-\u001f]/.test(next)) return '/'
  return next
}

/** If one language is empty the other is used for both, so nothing renders blank. */
export function fillBoth(text: LocalizedText, max: number): LocalizedText {
  const en = clean(text.en, max)
  const ar = clean(text.ar, max)
  return { en: en || ar, ar: ar || en }
}
