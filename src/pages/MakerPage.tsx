import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Bookmark, CheckCircle2, BookmarkCheck, ExternalLink, MapPin, QrCode, ShoppingBag, Store, User, UtensilsCrossed } from 'lucide-react'
import { getCategory } from '../data/makers'
import { canEditMaker, canViewMaker, useMakers } from '../data/repository'
import { useAuth } from '../auth'
import { MakerStatusBadge } from '../components/StatusBadge'
import { trails } from '../data/trails'
import type { Product } from '../types'
import { useStore } from '../store'
import { useI18n, usePageTitle } from '../i18n'
import MakerAvatar from '../components/MakerAvatar'
import MakerCover from '../components/MakerCover'
import { Pill, UnclaimedBadge, VerifiedBadge } from '../components/Badge'
import { LocationCard, makerMapLink } from '../components/MakerLocation'
import { RatingSummary, ReviewsSection } from '../components/Reviews'
import QrModal from '../components/QrModal'
import QtyStepper from '../components/QtyStepper'
import Timeline from '../components/Timeline'
import NotFound from './NotFound'

function ProductRow({ makerId, product, canOrder }: { makerId: string; product: Product; canOrder: boolean }) {
  const { addToBag, notify } = useStore()
  const { t, tr, formatPrice } = useI18n()
  const [qty, setQty] = useState(1)
  return (
    <li className="rounded-2xl border border-line bg-white p-4">
      <div className="flex justify-between gap-3">
        <div>
          <h3 className="font-semibold">{tr(product.name)}</h3>
          <p className="text-xs text-ink-soft">{tr(product.unit)}</p>
          <p className="mt-1 text-sm text-ink-soft">{tr(product.description)}</p>
        </div>
        <p className="whitespace-nowrap font-bold text-palm-800">{formatPrice(product.priceAed)}</p>
      </div>
      <div className="mt-3 flex flex-col gap-3">
        <QtyStepper label={t('qty.label', { name: tr(product.name) })} value={qty} onChange={setQty} />
        <button
          type="button"
          disabled={!canOrder}
          onClick={() => {
            addToBag(makerId, product.id, qty)
            notify(t('toast.added', { qty, name: tr(product.name) }))
            setQty(1)
          }}
          className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-terra-600 px-4 text-sm font-semibold text-white hover:bg-terra-700 disabled:opacity-50"
        >
          <ShoppingBag size={18} aria-hidden="true" />
          <span className="text-start leading-tight">
            {t('maker.reorder')}
            <span className="block text-xs font-medium text-white/90">{t('maker.addLine', { qty, price: formatPrice(product.priceAed * qty) })}</span>
          </span>
        </button>
      </div>
    </li>
  )
}

export default function MakerPage() {
  const { id } = useParams()
  const { all } = useMakers()
  const { user } = useAuth()
  const found = all.find((m) => m.id === id)
  const maker = canViewMaker(user, found) ? found : undefined
  const [params, setParams] = useSearchParams()
  const { isSaved, toggleSaved, saveMaker, notify } = useStore()
  const { t, tr } = useI18n()
  const [qrOpen, setQrOpen] = useState<false | 'booth' | 'menu'>(false)
  const handledScan = useRef<string | null>(null)
  const [scanBanner, setScanBanner] = useState<string | null>(null)

  usePageTitle(maker ? tr(maker.name) : t('maker.notFound.title'))

  useEffect(() => setQrOpen(false), [id])

  const fromBooth = params.get('src') === 'booth' || params.get('s') === 'b'
  useEffect(() => {
    if (!maker || !fromBooth || handledScan.current === maker.id) return
    handledScan.current = maker.id
    if (maker.listing === 'unclaimed') {
      // Unclaimed listings have no booth: never auto-save them from a scan link.
      setParams({}, { replace: true })
      return
    }
    setScanBanner(maker.id)
    if (saveMaker(maker.id)) notify(t('toast.savedBooth'))
    else notify(t('toast.alreadyPass'))
    setParams({}, { replace: true })
  }, [maker, fromBooth, saveMaker, notify, setParams, t])

  if (!maker) {
    return <NotFound title={t('maker.notFound.title')} text={t('maker.notFound.text')} />
  }

  const saved = isSaved(maker.id)
  const unclaimed = maker.listing === 'unclaimed'
  const googleLink = makerMapLink(maker)
  const onTrails = trails.filter((tl) => tl.stops.some((s) => s.kind === 'maker' && s.makerId === maker.id))

  return (
    <div className="space-y-6">
      <Link to="/makers" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-palm-700">
        <ArrowLeft size={16} className="rtl:-scale-x-100" aria-hidden="true" /> {t('maker.back')}
      </Link>

      {maker.status !== 'approved' && (
        <div role="status" className="rounded-2xl border-2 border-sand-300 bg-sand-100 p-3 text-sm">
          <MakerStatusBadge status={maker.status} />
          <p className="mt-1 font-semibold">{t(`maker.hidden.${maker.status}`)}</p>
        </div>
      )}

      {scanBanner === maker.id && (
        <div role="status" className="flex items-start gap-2 rounded-2xl border-2 border-palm-600 bg-palm-50 p-3 text-palm-800">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-semibold">{t('maker.scanOk', { name: tr(maker.name) })}</p>
        </div>
      )}

      <article className="overflow-hidden rounded-3xl border border-line bg-white md:grid md:grid-cols-2">
        <MakerCover maker={maker} seed={`page-${maker.id}`} className="h-56 md:h-full" eager />
        <div className="space-y-3 p-5 md:p-8">
          <div className="flex flex-wrap gap-2">
            {unclaimed ? <UnclaimedBadge /> : <VerifiedBadge verified={maker.verified} />}
            <Pill>{tr(getCategory(maker.category).label)}</Pill>
          </div>
          <div className="flex items-center gap-3">
            <MakerAvatar maker={maker} describe className="size-16 text-3xl" />
            <h1 className="font-display text-3xl font-bold leading-tight">{tr(maker.name)}</h1>
          </div>
          {!unclaimed && <RatingSummary makerId={maker.id} />}
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1"><MapPin size={14} aria-hidden="true" /> {t('maker.areaLine', { area: tr(maker.area) })}</span>
            {maker.owner && <span className="inline-flex items-center gap-1"><User size={14} aria-hidden="true" /> {tr(maker.owner)}</span>}
          </p>
          <h2 className="pt-2 text-sm font-bold uppercase tracking-wide text-terra-700">{t('maker.origin')}</h2>
          {maker.tagline.en && maker.story.length === 0 && <p className="text-ink">{tr(maker.tagline)}</p>}
          {maker.story.map((para, i) => (
            <p key={i} className="text-ink">{tr(para)}</p>
          ))}
          <div className="grid grid-cols-3 gap-2 pt-2 sm:flex sm:flex-row">
            <button
              type="button"
              aria-pressed={saved}
              aria-label={saved ? t('maker.saved') : t('maker.save')}
              onClick={() => toggleSaved(maker.id)}
              className={`inline-flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl px-2 text-xs font-semibold sm:flex-row sm:gap-2 sm:px-4 sm:text-sm ${
                saved ? 'bg-palm-100 text-palm-800 hover:bg-soft' : 'bg-palm-700 text-white hover:bg-palm-800'
              }`}
            >
              {saved ? <BookmarkCheck size={18} aria-hidden="true" /> : <Bookmark size={18} aria-hidden="true" />}
              {saved ? t('maker.savedShort') : t('maker.saveShort')}
            </button>
            <Link
              to={`/menu/${maker.id}`}
              aria-label={t('maker.viewMenu')}
              className="inline-flex min-h-11 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-xl border-2 border-palm-700 px-2 text-xs font-semibold text-palm-700 hover:bg-soft sm:flex-row sm:gap-2 sm:px-4 sm:text-sm"
            >
              <UtensilsCrossed size={18} aria-hidden="true" /> {t('maker.menuShort')}
            </Link>
            <button
              type="button"
              onClick={() => setQrOpen(unclaimed ? 'menu' : 'booth')}
              aria-label={unclaimed ? t('maker.menuQr') : t('maker.qr')}
              className="inline-flex min-h-11 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-xl border-2 border-palm-700 px-2 text-xs font-semibold text-palm-700 hover:bg-soft sm:flex-row sm:gap-2 sm:px-4 sm:text-sm"
            >
              <QrCode size={18} aria-hidden="true" /> {t('maker.qrShort')}
            </button>
          </div>
          {!unclaimed && <p className="pt-1 text-xs text-ink-soft">{t('photo.note')}</p>}
          {unclaimed && maker.photoCredit && <p className="pt-1 text-xs text-ink-soft">{tr(maker.photoCredit)}</p>}
        </div>
      </article>

      {maker.timeline.length > 0 && (
      <section aria-labelledby="timeline-h" className="rounded-3xl border border-line bg-white p-5 md:p-8">
        <h2 id="timeline-h" className="mb-5 font-display text-2xl font-bold">{t('maker.timeline')}</h2>
        <div className="max-w-2xl"><Timeline entries={maker.timeline} /></div>
      </section>
      )}

      {unclaimed ? (
        <>
          <section aria-labelledby="products-h" className="space-y-3">
            <h2 id="products-h" className="font-display text-2xl font-bold">{t('maker.products')}</h2>
            <p className="rounded-2xl border border-dashed border-ctrl p-5 text-sm text-ink-soft">{t('listing.noProducts')}</p>
          </section>
          <LocationCard maker={maker} isOwner={false} />
          <section aria-labelledby="claim-h" className="space-y-2 rounded-3xl border-2 border-palm-600 bg-palm-50 p-5">
            <h2 id="claim-h" className="flex items-center gap-2 font-display text-xl font-bold"><Store size={20} aria-hidden="true" /> {t('listing.claim.title')}</h2>
            <p className="text-sm">{t('listing.claim.text')}</p>
            <Link to="/register?role=maker" className="inline-flex min-h-11 items-center rounded-xl bg-palm-700 px-4 text-sm font-semibold text-white hover:bg-palm-800">{t('listing.claim.button')}</Link>
          </section>
          <section aria-labelledby="reviews-h" className="space-y-2">
            <h2 id="reviews-h" className="font-display text-2xl font-bold">{t('rev.title')}</h2>
            <p className="rounded-2xl bg-soft p-4 text-sm">{t('listing.reviewsNote')}</p>
            {googleLink && (
              <a href={googleLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-palm-700 px-4 text-sm font-semibold text-palm-700 hover:bg-soft">
                <ExternalLink size={18} aria-hidden="true" /> {t('listing.viewGoogle')}
              </a>
            )}
          </section>
        </>
      ) : (
        <>
      <section aria-labelledby="products-h" className="space-y-3">
        <h2 id="products-h" className="font-display text-2xl font-bold">{t('maker.products')}</h2>
        <p className="text-sm text-ink-soft">{t('maker.productsNote')}</p>
        <ul className="grid gap-3 md:grid-cols-2">
          {maker.products.map((p) => (
            <ProductRow key={p.id} makerId={maker.id} product={p} canOrder={maker.status === 'approved'} />
          ))}
        </ul>
      </section>

          <LocationCard maker={maker} isOwner={canEditMaker(user, maker)} />

          <ReviewsSection maker={maker} />
        </>
      )}

      {onTrails.length > 0 && (
        <section aria-labelledby="visit-h" className="rounded-2xl bg-soft p-4">
          <h2 id="visit-h" className="font-semibold">{t('maker.visit')}</h2>
          <ul className="mt-2 list-inside list-disc text-sm">
            {onTrails.map((tl) => (
              <li key={tl.id}>
                <Link to="/trail" className="-my-3 inline-block py-3 font-medium text-terra-700 underline">{tr(tl.title)}</Link> ({tr(tl.driveTime)})
              </li>
            ))}
          </ul>
        </section>
      )}

      {qrOpen && <QrModal maker={maker} startOn={qrOpen} onClose={() => setQrOpen(false)} />}
    </div>
  )
}
