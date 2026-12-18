export type ImageError = 'type' | 'tooLarge' | 'read'

export const MAX_BYTES = 300_000
const MAX_INPUT_BYTES = 12_000_000

/**
 * Resizes an image to at most `maxSide` pixels and re-encodes it as JPEG under about 300 KB.
 * `square` crops the centre, for portraits. Everything happens in the browser; nothing is uploaded.
 */
export async function resizeToJpeg(file: File, square: boolean, maxSide = 800): Promise<{ ok: true; dataUrl: string } | { ok: false; error: ImageError }> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return { ok: false, error: 'type' }
  if (file.size > MAX_INPUT_BYTES) return { ok: false, error: 'tooLarge' }
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    return { ok: false, error: 'read' }
  }
  const side = square ? Math.min(bitmap.width, bitmap.height) : 0
  const sx = square ? (bitmap.width - side) / 2 : 0
  const sy = square ? (bitmap.height - side) / 2 : 0
  const sw = square ? side : bitmap.width
  const sh = square ? side : bitmap.height
  let scale = Math.min(1, maxSide / Math.max(sw, sh))
  for (let attempt = 0; attempt < 4; attempt++) {
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(sw * scale))
    canvas.height = Math.max(1, Math.round(sh * scale))
    const ctx = canvas.getContext('2d')
    if (!ctx) return { ok: false, error: 'read' }
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(bitmap, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height)
    for (const q of [0.85, 0.7, 0.55, 0.4]) {
      const dataUrl = canvas.toDataURL('image/jpeg', q)
      if (Math.floor(((dataUrl.length - 23) * 3) / 4) <= MAX_BYTES) {
        bitmap.close()
        return { ok: true, dataUrl }
      }
    }
    scale *= 0.75
  }
  bitmap.close()
  return { ok: false, error: 'tooLarge' }
}
