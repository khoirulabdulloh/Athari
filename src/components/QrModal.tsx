import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Copy, Download, FileImage, Maximize2, Printer } from 'lucide-react'
import type { Maker } from '../types'
import Dialog from './Dialog'
import BoothQrCard from './BoothQrCard'
import { useStore } from '../store'
import { useI18n } from '../i18n'
import AthariQr from './AthariQr'
import { downloadQrPng, downloadQrSvg } from '../lib/qrExport'
import { boothQrUrl, landingUrl, makerUrl, menuUrl } from '../lib/urls'

const act = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold'
const primary = `${act} bg-palm-700 text-white hover:bg-palm-800`
const outline = `${act} border-2 border-palm-700 text-palm-700 hover:bg-soft`

/** Booth QR card dialog. Pass a maker for its profile QR, or omit it for the general Athari landing QR. */
export default function QrModal({ maker, onClose, startOn }: { maker?: Maker; onClose: () => void; startOn?: 'booth' | 'menu' }) {
  const unclaimed = maker?.listing === 'unclaimed'
  // Unclaimed listings have no booth card, only a menu card. Other makers can switch between the two.
  const [tab, setTab] = useState<'booth' | 'menu'>(unclaimed ? 'menu' : (startOn ?? 'booth'))
  const menu = !!maker && tab === 'menu'
  const url = maker ? (menu ? menuUrl(maker.id) : makerUrl(maker.id)) : landingUrl()
  const fileName = maker ? (menu ? `athari-menu-${maker.id}` : `athari-${maker.id}`) : 'athari-landing'
  const { notify } = useStore()
  const { t, tr } = useI18n()
  const [big, setBig] = useState(false)
  const [copied, setCopied] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  // The "Copied" state is for one link only: reset it when the card changes and after a few seconds.
  useEffect(() => {
    setCopied(false)
  }, [tab])
  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2500)
    return () => window.clearTimeout(id)
  }, [copied])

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
    <Dialog title={maker ? (menu ? t('qr.menuTitle') : t('qr.title')) : t('qr.landingTitle')} onClose={onClose} wide={big}>
      {maker && !unclaimed && !big && (
        <div role="group" aria-label={t('qr.title')} className="no-print flex gap-2 px-4 pt-3">
          {(['booth', 'menu'] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={tab === k}
              onClick={() => setTab(k)}
              className={`min-h-11 flex-1 rounded-xl px-3 text-sm font-semibold ${tab === k ? 'bg-palm-700 text-white' : 'border-2 border-palm-700 text-palm-700 hover:bg-soft'}`}
            >
              {t(k === 'booth' ? 'qr.tabBooth' : 'qr.tabMenu')}
            </button>
          ))}
        </div>
      )}
      {big ? (
        <div className="no-print flex flex-col items-center gap-3 p-2 text-center">
          <div dir="ltr" className="w-full rounded-2xl bg-ivory p-1" style={{ maxWidth: 'min(100%, calc(100vh - 17rem))' }}>
            <AthariQr value={maker ? (menu ? menuUrl(maker.id) : boothQrUrl(maker.id)) : url} title={maker ? t(menu ? 'qr.menuAlt' : 'qr.alt', { name: tr(maker.name) }) : t('qr.landingAlt')} className="block w-full" />
          </div>
          <p className="text-sm text-ink/80">{t('qr.largeHint')}</p>
          <button type="button" onClick={() => setBig(false)} className={outline}>
            <ArrowLeft size={16} aria-hidden="true" className="rtl:rotate-180" /> {t('qr.back')}
          </button>
        </div>
      ) : null}
      <div ref={box} hidden={big}>{maker ? <BoothQrCard kind="maker" maker={maker} url={url} qrValue={menu ? menuUrl(maker.id) : boothQrUrl(maker.id)} variant={menu ? 'menu' : 'profile'} sample={!!maker.menuSample} /> : <BoothQrCard kind="landing" url={url} />}</div>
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
