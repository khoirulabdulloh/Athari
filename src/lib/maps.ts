// Google Maps helpers. No API key is used. Every URL is built only from validated numbers, never from raw text,
// and a maker-supplied listing link is accepted only when it is https and on a Google Maps host.

export const isLat = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= -90 && v <= 90
export const isLng = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= -180 && v <= 180

/** Parses a typed coordinate such as "23.652" or "23,652" (decimal comma). Returns undefined when it is not a finite number. */
export function parseCoord(raw: string): number | undefined {
  const s = raw.trim().replace(',', '.')
  if (!/^-?\d{1,3}(\.\d+)?$/.test(s)) return undefined
  const n = Number(s)
  return Number.isFinite(n) ? n : undefined
}

const fmt = (n: number): string => String(Number(n.toFixed(6)))

export interface LatLng {
  lat: number
  lng: number
}

export const mapsSearchUrl = ({ lat, lng }: LatLng): string => `https://www.google.com/maps/search/?api=1&query=${fmt(lat)},${fmt(lng)}`
export const mapsDirectionsUrl = ({ lat, lng }: LatLng): string => `https://www.google.com/maps/dir/?api=1&destination=${fmt(lat)},${fmt(lng)}`
export const mapsEmbedUrl = ({ lat, lng }: LatLng): string => `https://maps.google.com/maps?q=${fmt(lat)},${fmt(lng)}&z=12&output=embed`

const SAFE_QUERY_KEYS = new Set(['api', 'query', 'query_place_id', 'q', 'll', 'z', 'hl', 'cid', 'center', 'zoom', 'entry'])
const GOOGLE_HOSTS = new Set(['google.com', 'www.google.com', 'maps.google.com'])

/**
 * Returns a normalised https Google Maps link, or null when the value is not an allowed one.
 * Allowed: google.com, www.google.com and maps.google.com under /maps; goo.gl under /maps; and maps.app.goo.gl short codes.
 * Redirectors (/url?q=), My Maps (/maps/d/), encoded slashes, dot segments and http values in query parameters are rejected.
 * Hash and unknown query parameters are dropped from the stored link.
 */
export function safeGoogleMapsUrl(raw: string): string | null {
  const value = raw.trim()
  if (value.length === 0 || value.length > 500 || /[\u0000-\u001f\s]/.test(value)) return null
  let u: URL
  try {
    u = new URL(value)
  } catch {
    return null
  }
  if (u.protocol !== 'https:' || u.username || u.password || u.port) return null
  const host = u.hostname.toLowerCase()
  const path = u.pathname
  if (/%2f|%5c|%2e|%00/i.test(path) || path.includes('..') || path.includes('\\')) return null

  if (host === 'maps.app.goo.gl') {
    return /^\/[A-Za-z0-9_-]{6,40}$/.test(path) ? `https://maps.app.goo.gl${path}` : null
  }
  if (host === 'goo.gl') {
    return path === '/maps' || path.startsWith('/maps/') ? `https://goo.gl${path}` : null
  }
  if (!GOOGLE_HOSTS.has(host)) return null
  if (!(path === '/maps' || path.startsWith('/maps/'))) return null
  if (path === '/maps/d' || path.startsWith('/maps/d/')) return null
  const keep = new URLSearchParams()
  for (const [k, v] of u.searchParams) {
    if (/^\s*(https?:|\/\/|javascript:|data:)/i.test(v)) return null
    if (SAFE_QUERY_KEYS.has(k) && v.length <= 200) keep.append(k, v)
  }
  const qs = keep.toString()
  return `https://${host}${path}${qs ? `?${qs}` : ''}`
}

/**
 * Google Maps directions link for a list of stop queries (text or "lat,lng"): the first is the origin, the last the
 * destination, the rest waypoints. One stop gives a search link. Queries are encoded, never inserted raw.
 */
export function mapsRouteUrl(queries: string[]): string | null {
  const q = queries.map((s) => s.trim()).filter(Boolean)
  if (q.length === 0) return null
  const p = new URLSearchParams({ api: '1' })
  if (q.length === 1) {
    p.set('query', q[0])
    return `https://www.google.com/maps/search/?${p.toString()}`
  }
  p.set('origin', q[0])
  p.set('destination', q[q.length - 1])
  if (q.length > 2) p.set('waypoints', q.slice(1, -1).join('|'))
  return `https://www.google.com/maps/dir/?${p.toString()}`
}
