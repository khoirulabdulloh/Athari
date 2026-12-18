import { assetUrl } from '../config'

let logoCache: Promise<string> | null = null

/** The logo as a data URL, fetched once, so exported SVG and PNG files are self-contained. */
function logoDataUrl(): Promise<string> {
  logoCache ??= fetch(assetUrl('logo-mark.png'))
    .then((r) => r.blob())
    .then(
      (b) =>
        new Promise<string>((resolve, reject) => {
          const fr = new FileReader()
          fr.onload = () => resolve(String(fr.result))
          fr.onerror = () => reject(fr.error)
          fr.readAsDataURL(b)
        }),
    )
  logoCache.catch(() => {
    logoCache = null
  })
  return logoCache
}

/** Standalone SVG markup for a rendered Athari QR element, with the logo embedded. */
async function qrSvgMarkup(svg: SVGSVGElement, px = 1000): Promise<string> {
  const clone = svg.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  clone.setAttribute('width', String(px))
  clone.setAttribute('height', String(px))
  clone.removeAttribute('style')
  clone.removeAttribute('class')
  clone.removeAttribute('data-athari-qr')
  clone.querySelector('image')?.setAttribute('href', await logoDataUrl())
  return new XMLSerializer().serializeToString(clone)
}

function downloadBlob(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function downloadQrSvg(svg: SVGSVGElement, name: string): Promise<void> {
  downloadBlob(new Blob([await qrSvgMarkup(svg)], { type: 'image/svg+xml' }), `${name}.svg`)
}

/** Renders the QR to a PNG at the given width (default 1600 px, 4x of a 400 px display). */
export async function downloadQrPng(svg: SVGSVGElement, name: string, px = 1600): Promise<void> {
  const markup = await qrSvgMarkup(svg, px)
  // A data: URL (not blob:) keeps the strict Content-Security-Policy (img-src 'self' data:) intact.
  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`
  const img = new Image()
  img.decoding = 'sync'
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve()
    img.onerror = () => reject(new Error('SVG failed to load'))
    img.src = url
  })
  const canvas = document.createElement('canvas')
  canvas.width = px
  canvas.height = px
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')
  ctx.drawImage(img, 0, 0, px, px)
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('PNG export failed')
  downloadBlob(blob, `${name}.png`)}
