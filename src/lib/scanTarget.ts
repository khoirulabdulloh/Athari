/** Origin of the public Athari demo. QR codes printed from it are accepted from any other origin (for example localhost). */
const PUBLIC_ORIGIN = 'https://khoirulabdulloh.github.io'
const PUBLIC_PATH = '/Athari/'
const MAX_LEN = 300

export type ScanResult = { ok: true; id: string; kind: 'maker' | 'menu' } | { ok: false; reason: 'invalid' | 'landing' }

/**
 * Decides what a scanned QR text may open. Only Athari's own maker and menu pages are accepted: same origin and path as this
 * site (or the public demo), the hash route `#/maker/<id>` or `#/menu/<id>`, and an id that exists in the matching set. Anything else is
 * rejected and never opened, so a code from another site cannot send the visitor elsewhere.
 */
export function parseScan(text: string, knownIds: ReadonlySet<string>, here: Pick<Location, 'origin' | 'pathname'> = window.location, menuIds: ReadonlySet<string> = new Set()): ScanResult {
  if (typeof text !== 'string' || text.length === 0 || text.length > MAX_LEN) return { ok: false, reason: 'invalid' }
  let u: URL
  try {
    u = new URL(text.trim())
  } catch {
    return { ok: false, reason: 'invalid' }
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return { ok: false, reason: 'invalid' }
  if (u.username || u.password || u.search) return { ok: false, reason: 'invalid' }
  const ours = (u.origin === here.origin && u.pathname === here.pathname) || (u.origin === PUBLIC_ORIGIN && u.pathname === PUBLIC_PATH)
  if (!ours) return { ok: false, reason: 'invalid' }
  if (u.hash === '' || u.hash === '#' || u.hash === '#/') return { ok: false, reason: 'landing' }
  const m = /^#\/(maker|menu)\/([a-z0-9-]{1,80})(?:\?[^#]*)?$/.exec(u.hash)
  if (!m) return { ok: false, reason: 'invalid' }
  const kind = m[1] as 'maker' | 'menu'
  if (!(kind === 'maker' ? knownIds : menuIds).has(m[2])) return { ok: false, reason: 'invalid' }
  return { ok: true, id: m[2], kind }
}
