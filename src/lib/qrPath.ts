import QRCode from 'qrcode'

/** Quiet zone in modules on every side (QR specification minimum). */
export const QUIET = 4
/** Side of a finder pattern in modules. */
export const FINDER = 7
/** Intrinsic size of public/logo-mark.png (464 x 512, width/height about 0.906). */
const LOGO_W = 464
const LOGO_H = 512

export interface QrMatrix {
  size: number
  get: (row: number, col: number) => boolean
}

/** Encodes text as a real QR symbol with error correction level H. */
export function encodeMatrix(text: string): QrMatrix {
  const { modules } = QRCode.create(text, { errorCorrectionLevel: 'H' })
  return { size: modules.size, get: (r, c) => modules.get(r, c) === 1 }
}

/** Odd plate side in modules: about 15% of the symbol width (7 modules for versions 7 and 8), never above 21% of the width or 4.5% of the area. */
export function plateSide(size: number): number {
  let n = 2 * Math.floor((size * 0.15) / 2) + 1
  while (n > 1 && (n / size > 0.21 || (n * n) / (size * size) > 0.045)) n -= 2
  return n
}

export function inFinderZone(size: number, r: number, c: number): boolean {
  const top = r < FINDER
  const bottom = r >= size - FINDER
  const left = c < FINDER
  const right = c >= size - FINDER
  return (top && left) || (top && right) || (bottom && left)
}

const f3 = (n: number): string => String(Math.round(n * 1000) / 1000)

/** Rounded rectangle with one radius per corner (0 gives a square corner). Order: top-left, top-right, bottom-right, bottom-left. */
function roundRect(x: number, y: number, w: number, h: number, [tl, tr, br, bl]: number[]): string {
  const p: string[] = [`M${f3(x + tl)} ${f3(y)}`, `H${f3(x + w - tr)}`]
  if (tr) p.push(`A${f3(tr)} ${f3(tr)} 0 0 1 ${f3(x + w)} ${f3(y + tr)}`)
  p.push(`V${f3(y + h - br)}`)
  if (br) p.push(`A${f3(br)} ${f3(br)} 0 0 1 ${f3(x + w - br)} ${f3(y + h)}`)
  p.push(`H${f3(x + bl)}`)
  if (bl) p.push(`A${f3(bl)} ${f3(bl)} 0 0 1 ${f3(x)} ${f3(y + h - bl)}`)
  p.push(`V${f3(y + tl)}`)
  if (tl) p.push(`A${f3(tl)} ${f3(tl)} 0 0 1 ${f3(x + tl)} ${f3(y)}`)
  p.push('Z')
  return p.join('')
}

/** Concave fillet filling the empty cell next to corner point (px, py); (dx, dy) points into the empty cell. */
function fillet(px: number, py: number, dx: number, dy: number, f: number): string {
  const sweep = -dx * dy > 0 ? 1 : 0
  return `M${f3(px)} ${f3(py)}L${f3(px + dx * f)} ${f3(py)}A${f3(f)} ${f3(f)} 0 0 ${sweep} ${f3(px)} ${f3(py + dy * f)}Z`
}

export interface QrGeometry {
  size: number
  /** Side of the viewBox in modules, quiet zone included. */
  viewBox: number
  /** Data modules, one path in viewBox coordinates. */
  dataPath: string
  /** Finder frames (evenodd) and centres. */
  finderFrames: string
  finderCenters: { cx: number; cy: number; r: number }[]
  /** Logo plate in viewBox coordinates. */
  plate: { x: number; y: number; side: number; radius: number }
  logo: { x: number; y: number; w: number; h: number }
  /** Predicate over matrix coordinates: true when the cell is drawn as a data module. */
  isDrawn: (r: number, c: number) => boolean
}

const FILLET = 0.3
// Finder frame corner radii (outer 7x7, inner 5x5). Decoders disagree: larger radii help jsQR but stop OpenCV from
// detecting the finders; smaller ones do the opposite. 0.8 / 0.4 balances them (ZXing-C++ read every size either way).
const FRAME_R = 0.8
const HOLE_R = 0.4
const PLATE_PAD = 0.6

export function buildGeometry(m: QrMatrix): QrGeometry {
  const { size } = m
  const side = plateSide(size)
  const start = (size - side) / 2
  if (!Number.isInteger(start)) throw new Error('Logo plate is not centred on the module grid')
  // The plate must never touch finder patterns or the timing patterns (row and column 6).
  if (start <= FINDER + 1 || start - 1 <= 6 || start + side >= size - FINDER - 1 || (side * side) / (size * size) > 0.045) {
    throw new Error('Logo plate too large for this symbol')
  }
  const inPlate = (r: number, c: number) => r >= start && r < start + side && c >= start && c < start + side
  const isDrawn = (r: number, c: number): boolean =>
    r >= 0 && c >= 0 && r < size && c < size && m.get(r, c) && !inFinderZone(size, r, c) && !inPlate(r, c)

  const parts: string[] = []
  const fil: string[] = []
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!isDrawn(r, c)) continue
      const up = isDrawn(r - 1, c)
      const dn = isDrawn(r + 1, c)
      const lf = isDrawn(r, c - 1)
      const rt = isDrawn(r, c + 1)
      const rad = [!up && !lf, !up && !rt, !dn && !rt, !dn && !lf].map((b) => (b ? 0.5 : 0))
      const x = c + QUIET
      const y = r + QUIET
      parts.push(roundRect(x, y, 1, 1, rad))
      // Concave fillets where three of the four modules around a corner point are present.
      if (rt && dn && !isDrawn(r + 1, c + 1)) fil.push(fillet(x + 1, y + 1, 1, 1, FILLET))
      if (lf && dn && !isDrawn(r + 1, c - 1)) fil.push(fillet(x, y + 1, -1, 1, FILLET))
      if (rt && up && !isDrawn(r - 1, c + 1)) fil.push(fillet(x + 1, y, 1, -1, FILLET))
      if (lf && up && !isDrawn(r - 1, c - 1)) fil.push(fillet(x, y, -1, -1, FILLET))
    }
  }

  const origins = [
    [QUIET, QUIET],
    [QUIET + size - FINDER, QUIET],
    [QUIET, QUIET + size - FINDER],
  ]
  const finderFrames = origins
    .map(([x, y]) => roundRect(x, y, 7, 7, [FRAME_R, FRAME_R, FRAME_R, FRAME_R]) + roundRect(x + 1, y + 1, 5, 5, [HOLE_R, HOLE_R, HOLE_R, HOLE_R]))
    .join('')
  const finderCenters = origins.map(([x, y]) => ({ cx: x + 3.5, cy: y + 3.5, r: 1.5 }))

  const px = QUIET + start
  const box = side - 2 * PLATE_PAD
  const h = Math.min(box, (box * LOGO_H) / LOGO_W)
  const w = (h * LOGO_W) / LOGO_H
  return {
    size,
    viewBox: size + 2 * QUIET,
    dataPath: parts.join('') + fil.join(''),
    finderFrames,
    finderCenters,
    plate: { x: px, y: px, side, radius: 1.5 },
    logo: { x: px + (side - w) / 2, y: px + (side - h) / 2, w, h },
    isDrawn,
  }
}
