import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Bookmark, CheckCircle2, BookmarkCheck, MapPin, QrCode, ShoppingBag, User } from 'lucide-react'
import { categoryLabel, getMaker } from '../data/makers'
import { trails } from '../data/trails'
import type { Product } from '../types'
import { useStore } from '../store'
import MakerArt from '../components/MakerArt'
import { Pill, VerifiedBadge } from '../components/Badge'
import QrModal from '../components/QrModal'
import QtyStepper from '../components/QtyStepper'
import NotFound from './NotFound'

function ProductRow({ makerId, product }: { makerId: string; product: Product }) {
  const { addToBag, notify } = useStore()
  const [qty, setQty] = useState(1)
  return (
    <li className="rounded-2xl border border-sand-200 bg-white p-4">
      <div className="flex justify-between gap-3">
        <div>
          <h3 className="font-semibold">{product.name}</h3>
          <p className="text-xs text-ink-soft">{product.unit}</p>
          <p className="mt-1 text-sm text-ink-soft">{product.description}</p>
        </div>
        <p className="whitespace-nowrap font-bold text-palm-800">AED {product.priceAed}</p>
      </div>
      <div className="mt-3 flex flex-col gap-3">
        <QtyStepper label={`Quantity of ${product.name}`} value={qty} onChange={setQty} />
        <button
          type="button"
          onClick={() => {
            addToBag(makerId, product.id, qty)
            notify(`Added ${qty} x ${product.name}`)
            setQty(1)
          }}
          className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-terra-600 px-4 text-sm font-semibold text-white hover:bg-terra-700"
        >
          <ShoppingBag size={18} aria-hidden="true" />
          <span className="text-left leading-tight">
            Re-Order / Request Batch
            <span className="block text-xs font-medium text-white/90">Add {qty} · AED {product.priceAed * qty}</span>
          </span>
        </button>
      </div>
    </li>
  )
}

export default function MakerPage() {
  const { id } = useParams()
  const maker = getMaker(id)
  const [params, setParams] = useSearchParams()
  const { isSaved, toggleSaved, saveMaker, notify } = useStore()
  const [qrOpen, setQrOpen] = useState(false)
  const handledScan = useRef<string | null>(null)
  const [scanBanner, setScanBanner] = useState<string | null>(null)

  useEffect(() => setQrOpen(false), [id])

  const fromBooth = params.get('src') === 'booth'
  useEffect(() => {
    if (!maker || !fromBooth || handledScan.current === maker.id) return
    handledScan.current = maker.id
    setScanBanner(maker.name)
    if (saveMaker(maker.id)) notify('Saved from booth scan')
    else notify('Already in your pass')
    setParams({}, { replace: true })
  }, [maker, fromBooth, saveMaker, notify, setParams])

  if (!maker) {
    return <NotFound title="Maker not found" text="We could not find that maker. The QR code may be outdated." />
  }

  const saved = isSaved(maker.id)
  const onTrails = trails.filter((t) => t.stops.some((s) => s.kind === 'maker' && s.makerId === maker.id))

  return (
    <div className="space-y-6">
      <Link to="/" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-palm-700">
        <ArrowLeft size={16} aria-hidden="true" /> All makers
      </Link>

      {scanBanner === maker.name && (
        <div role="status" className="flex items-start gap-2 rounded-2xl border-2 border-palm-600 bg-palm-50 p-3 text-palm-800">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-semibold">Scan successful. {maker.name} saved to My Pass.</p>
        </div>
      )}

      <article className="overflow-hidden rounded-3xl border border-sand-200 bg-white md:grid md:grid-cols-2">
        <MakerArt accent={maker.accent} category={maker.category} seed={`page-${maker.id}`} initial={maker.name.charAt(0)} className="h-56 md:h-full" />
        <div className="space-y-3 p-5 md:p-8">
          <div className="flex flex-wrap gap-2">
            <VerifiedBadge verified={maker.verified} />
            <Pill>{categoryLabel[maker.category]}</Pill>
          </div>
          <h1 className="font-display text-3xl font-bold leading-tight">{maker.name}</h1>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1"><MapPin size={14} aria-hidden="true" /> {maker.area}, Al Dhafra</span>
            <span className="inline-flex items-center gap-1"><User size={14} aria-hidden="true" /> {maker.owner}</span>
          </p>
          <h2 className="pt-2 text-sm font-bold uppercase tracking-wide text-terra-700">Origin story</h2>
          <p className="text-ink">{maker.story}</p>
          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <button
              type="button"
              aria-pressed={saved}
              onClick={() => toggleSaved(maker.id)}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold ${
                saved ? 'bg-palm-100 text-palm-800 hover:bg-palm-50' : 'bg-palm-700 text-white hover:bg-palm-800'
              }`}
            >
              {saved ? <BookmarkCheck size={18} aria-hidden="true" /> : <Bookmark size={18} aria-hidden="true" />}
              {saved ? 'Saved to My Pass' : 'Save Maker to My Pass'}
            </button>
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-palm-700 px-4 text-sm font-semibold text-palm-700 hover:bg-palm-50"
            >
              <QrCode size={18} aria-hidden="true" /> Booth QR Code
            </button>
          </div>
        </div>
      </article>

      <section aria-labelledby="products-h" className="space-y-3">
        <h2 id="products-h" className="font-display text-2xl font-bold">Products</h2>
        <p className="text-sm text-ink-soft">Prices are sample prices. Requests are simulated in this demo.</p>
        <ul className="grid gap-3 md:grid-cols-2">
          {maker.products.map((p) => (
            <ProductRow key={p.id} makerId={maker.id} product={p} />
          ))}
        </ul>
      </section>

      {onTrails.length > 0 && (
        <section aria-labelledby="visit-h" className="rounded-2xl bg-sand-100 p-4">
          <h2 id="visit-h" className="font-semibold">Visit them off-peak</h2>
          <ul className="mt-2 list-inside list-disc text-sm">
            {onTrails.map((t) => (
              <li key={t.id}>
                <Link to="/trail" className="font-medium text-terra-700 underline">{t.title}</Link> ({t.driveTime})
              </li>
            ))}
          </ul>
        </section>
      )}

      {qrOpen && <QrModal maker={maker} onClose={() => setQrOpen(false)} />}
    </div>
  )
}
