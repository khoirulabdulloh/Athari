import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, CameraOff } from 'lucide-react'
import Dialog from './Dialog'
import { useI18n } from '../i18n'
import { parseScan } from '../lib/scanTarget'

type Status = 'starting' | 'scanning' | 'denied' | 'unavailable'
type Detect = (video: HTMLVideoElement) => Promise<string | null>

interface BarcodeDetectorLike {
  detect: (source: CanvasImageSource) => Promise<{ rawValue: string }[]>
}
interface BarcodeDetectorCtor {
  new (opts: { formats: string[] }): BarcodeDetectorLike
  getSupportedFormats?: () => Promise<string[]>
}

/** Native BarcodeDetector where it supports QR codes, otherwise jsQR, which is only downloaded when needed. */
async function makeDetector(): Promise<Detect> {
  const Native = (window as unknown as { BarcodeDetector?: BarcodeDetectorCtor }).BarcodeDetector
  if (Native) {
    try {
      const formats = (await Native.getSupportedFormats?.()) ?? ['qr_code']
      if (formats.includes('qr_code')) {
        const det = new Native({ formats: ['qr_code'] })
        return async (video) => (await det.detect(video))[0]?.rawValue ?? null
      }
    } catch {
      // fall through to jsQR
    }
  }
  const { default: jsQR } = await import('jsqr')
  const canvas = document.createElement('canvas')
  // jsQR is sensitive to the scale of the code, so each frame is tried at a few widths.
  const widths = [640, 480, 360, 260]
  return async (video) => {
    for (const target of widths) {
      const scale = Math.min(1, target / video.videoWidth)
      canvas.width = Math.max(1, Math.round(video.videoWidth * scale))
      canvas.height = Math.max(1, Math.round(video.videoHeight * scale))
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return null
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const hit = jsQR(img.data, img.width, img.height, { inversionAttempts: 'dontInvert' })
      if (hit?.data) return hit.data
    }
    return null
  }
}

interface Props {
  /** Ids of the makers a booth code may open. */
  knownIds: ReadonlySet<string>
  /** Ids whose menu page may be opened from a menu QR code. */
  menuIds: ReadonlySet<string>
  onClose: () => void
  /** Used when the camera cannot be used, or when the visitor prefers the demo. */
  onDemo: () => void
}

/** Camera QR scanner. The video stays on the device; the camera is switched off when the dialog closes. */
export default function ScannerDialog({ knownIds, menuIds, onClose, onDemo }: Props) {
  const { t } = useI18n()
  const navigate = useNavigate()
  const video = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState<Status>('starting')
  const [problem, setProblem] = useState<'invalid' | 'landing' | null>(null)
  const idsRef = useRef(knownIds)
  idsRef.current = knownIds
  const menuRef = useRef(menuIds)
  menuRef.current = menuIds
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    let stopped = false
    let stream: MediaStream | null = null
    let timer: number | undefined
    let clearTimer: number | undefined
    const release = () => {
      stopped = true
      window.clearTimeout(timer)
      window.clearTimeout(clearTimer)
      stream?.getTracks().forEach((tr) => tr.stop())
      stream = null
      if (video.current) video.current.srcObject = null
    }

    async function start() {
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
        setStatus('unavailable')
        return
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        })
      } catch (e) {
        const name = (e as DOMException)?.name
        setStatus(name === 'NotAllowedError' || name === 'SecurityError' ? 'denied' : 'unavailable')
        return
      }
      if (stopped) {
        stream.getTracks().forEach((tr) => tr.stop())
        return
      }
      const el = video.current
      if (!el) return
      el.srcObject = stream
      try {
        await el.play()
      } catch {
        // autoplay is allowed for a muted, inline stream started by a tap; ignore otherwise
      }
      setStatus('scanning')
      const detect = await makeDetector()
      let lastText = ''
      const tick = async () => {
        if (stopped) return
        const v = video.current
        if (v && v.readyState >= 2 && v.videoWidth > 0) {
          try {
            const text = await detect(v)
            if (text && !stopped) {
              const res = parseScan(text, idsRef.current, window.location, menuRef.current)
              if (res.ok) {
                release()
                closeRef.current()
                navigate(res.kind === 'menu' ? `/menu/${res.id}` : `/maker/${res.id}?src=booth`)
                return
              }
              if (text !== lastText) {
                lastText = text
                setProblem(res.reason)
                window.clearTimeout(clearTimer)
                clearTimer = window.setTimeout(() => {
                  setProblem(null)
                  lastText = ''
                }, 3500)
              }
            }
          } catch {
            // a failed frame is fine; try the next one
          }
        }
        timer = window.setTimeout(tick, 150)
      }
      tick()
    }

    start()
    return release
  }, [navigate])

  const failed = status === 'denied' || status === 'unavailable'

  return (
    <Dialog title={t('scanner.title')} onClose={onClose}>
      <div className="space-y-4">
        {!failed && (
          <div className="relative mx-auto aspect-square max-h-[45vh] w-full max-w-sm overflow-hidden rounded-2xl bg-ink">
            <video ref={video} playsInline muted autoPlay className="size-full object-cover" aria-label={t('scanner.videoLabel')} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-[14%] rounded-3xl border-4 border-white/90 shadow-[0_0_0_999px_rgba(33,53,42,0.45)]" />
            {status === 'starting' && (
              <p className="absolute inset-0 grid place-items-center p-6 text-center text-sm font-semibold text-white">{t('scanner.starting')}</p>
            )}
          </div>
        )}
        {failed && (
          <div className="flex items-start gap-3 rounded-2xl bg-soft p-4 text-sm text-ink">
            <CameraOff size={22} className="mt-0.5 shrink-0 text-palm-700" aria-hidden="true" />
            <p>{t(status === 'denied' ? 'scanner.denied' : 'scanner.unavailable')}</p>
          </div>
        )}
        <p role="status" aria-live="polite" className="min-h-5 text-center text-sm font-semibold text-terra-700">
          {problem ? t(problem === 'landing' ? 'scanner.landing' : 'scanner.invalid') : ''}
        </p>
        {!failed && status === 'scanning' && !problem && (
          <p className="flex items-center justify-center gap-2 text-center text-sm text-ink-soft">
            <Camera size={16} aria-hidden="true" /> {t('scanner.hint')}
          </p>
        )}
        <button
          type="button"
          onClick={onDemo}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border-2 border-palm-700 px-4 text-sm font-semibold text-palm-700 hover:bg-soft"
        >
          {t('scanner.demo')}
        </button>
        <p className="text-center text-xs text-ink-soft">{t('scanner.privacy')}</p>
      </div>
    </Dialog>
  )
}
