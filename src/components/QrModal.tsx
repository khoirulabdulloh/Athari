import { useRef, useState } from 'react'
import { ArrowLeft, Copy, Download, FileImage, Maximize2, Printer } from 'lucide-react'
import type { Maker } from '../types'
import Dialog from './Dialog'
import BoothQrCard from './BoothQrCard'
import { useStore } from '../store'
import { useI18n } from '../i18n'
import AthariQr from './AthariQr'
import { downloadQrPng, downloadQrSvg } from '../lib/qrExport'
import { boothQrUrl, landingUrl, makerUrl } from '../lib/urls'

const act = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold'
const primary = `${act} bg-palm-700 text-white hover:bg-palm-800`
const outline = `${act} border-2 border-palm-700 text-palm-700 hover:bg-soft`

/** Booth QR card dialog. Pass a maker for its profile QR, or omit it for the general Athari landing QR. */
export default function QrModal({ maker, onClose }: { maker?: Maker; onClose: () => void }) {
  const url = maker ? makerUrl(maker.id) : landingUrl()
  const fileName = maker ? `athari-${maker.id}` : 'athari-landing'
  const { notify } = useStore()
  const { t, tr } = useI18n()
  const [big, setBig] = useState(false)
  const [copied, setCopied] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      notify(t('toast.linkCopied'))
    } catch {
      notify(t('toast.copyFailed'))
    }
  }

  async function save(kind: 'png' | 'svg') {
    const svg = box.current?.querySelector<SVGSVGElement>('svg[data-athari-qr]')
    if (!svg) return
    try {
      if (kind === 'png') await downloadQrPng(svg, fileName)
      else await downloadQrSvg(svg, fileName)
    } catch {
      notify(t('qr.dlFailed'))
    }
  }

  return (
    <Dialog title={maker ? t('qr.title') : t('qr.landingTitle')} onClose={onClose} wide={big}>
      {big ? (
        <div className="no-print flex flex-col items-center gap-3 p-2 text-center">
          <div dir="ltr" className="w-full rounded-2xl bg-ivory p-1" style={{ maxWidth: 'min(100%, calc(100vh - 17rem))' }}>
            <AthariQr value={maker ? boothQrUrl(maker.id) : url} title={maker ? t('qr.alt', { name: tr(maker.name) }) : t('qr.landingAlt')} className="block w-full" />
          </div>
          <p className="text-sm text-ink/80">{t('qr.largeHint')}</p>
          <button type="button" onClick={() => setBig(false)} className={outline}>
            <ArrowLeft size={16} aria-hidden="true" className="rtl:rotate-180" /> {t('qr.back')}
          </button>
        </div>
      ) : null}
      <div ref={box} hidden={big}>{maker ? <BoothQrCard kind="maker" maker={maker} url={url} qrValue={boothQrUrl(maker.id)} /> : <BoothQrCard kind="landing" url={url} />}</div>
      {!big && (
      <div className="no-print grid grid-cols-2 gap-2 border-t border-line p-4">
        <button type="button" onClick={() => setBig(true)} className={`${primary} col-span-2`}>
          <Maximize2 size={16} aria-hidden="true" /> {t('qr.large')}
        </button>
        <button type="button" onClick={() => window.print()} className={`${outline} col-span-2`}>
          <Printer size={16} aria-hidden="true" /> {t('qr.print')}
        </button>
        <button type="button" onClick={() => save('png')} className={outline}>
          <FileImage size={16} aria-hidden="true" /> {t('qr.dlPng')}
        </button>
        <button type="button" onClick={() => save('svg')} className={outline}>
          <Download size={16} aria-hidden="true" /> {t('qr.dlSvg')}
        </button>
        <button type="button" onClick={copy} className={`${outline} col-span-2`}>
          <Copy size={16} aria-hidden="true" /> {copied ? t('qr.copied') : t('qr.copy')}
        </button>
      </div>
      )}
    </Dialog>
  )
}
