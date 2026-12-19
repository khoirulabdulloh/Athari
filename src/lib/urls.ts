/** Public profile URL of a maker. Based on the current origin and path, so it works on GitHub Pages under /Athari/. */
export function makerUrl(id: string): string {
  return `${window.location.origin}${window.location.pathname}#/maker/${id}`
}

/** URL of the general Athari landing page (the hash route '#/'). */
export function landingUrl(): string {
  return `${window.location.origin}${window.location.pathname}#/`
}

/** Value encoded in a maker's booth QR code: the profile link plus `?s=b`, so a scan with any phone camera saves the maker to My Pass. */
export function boothQrUrl(id: string): string {
  return `${makerUrl(id)}?s=b`
}

/** Public menu page of a maker or café. Encoded by the menu QR code. */
export function menuUrl(id: string): string {
  return `${window.location.origin}${window.location.pathname}#/menu/${id}`
}
