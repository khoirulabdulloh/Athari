import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Copy, Printer } from 'lucide-react'
import type { Maker } from '../types'
import Dialog from './Dialog'
import { useStore } from '../store'
import { assetUrl } from '../config'

export function makerUrl(id: string): string {
  return `${window.location.origin}${window.location.pathname}#/maker/${id}`
}

export default function QrModal({ maker, onClose }: { maker: Maker; onClose: () => void }) {
  const url = makerUrl(maker.id)
  const { notify } = useStore()
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      notify('Link copied')
    } catch {
      notify('Copy failed. Select the link text instead.')
    }
  }

  return (
    <Dialog title="Booth QR Code" onClose={onClose}>
      <div className="print-area p-5 text-center">
        <img src={assetUrl('logo-mark.png')} alt="" width={36} height={40} className="mx-auto mb-2 h-10 w-auto" />
        <p className="font-display text-xl font-bold">{maker.name}</p>
        <p className="mb-4 text-sm text-ink-soft">Scan to meet the maker and re-order after the festival</p>
        <div className="mx-auto w-fit rounded-xl border border-line bg-white p-3">
          <QRCodeSVG value={url} size={208} level="M" marginSize={1} title={`QR code for ${maker.name}`} />
        </div>
        <p className="mt-3 break-all text-xs text-ink-soft">{url}</p>
        <p className="mt-2 text-sm font-semibold text-palm-700">Athari | <span lang="ar" dir="rtl">أثري</span></p>
      </div>
      <div className="no-print flex gap-2 border-t border-line p-4">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-palm-700 px-3 text-sm font-semibold text-white hover:bg-palm-800"
        >
          <Printer size={16} aria-hidden="true" /> Print
        </button>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-palm-700 px-3 text-sm font-semibold text-palm-700 hover:bg-soft"
        >
          <Copy size={16} aria-hidden="true" /> {copied ? 'Copied' : 'Copy link'}
        </button>
      </div>
    </Dialog>
  )
}
