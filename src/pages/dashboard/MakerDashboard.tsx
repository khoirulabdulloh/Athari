import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Hourglass, ImageUp, QrCode, Trash2, XCircle } from 'lucide-react'
import { useAuth } from '../../auth'
import { repoErrorKey } from '../../data/errors'
import { makerOf, ordersForMaker, setMakerPhoto, setOrderStatus, useMakers, useOrders } from '../../data/repository'
import type { Actor } from '../../data/repository'
import { useI18n, usePageTitle } from '../../i18n'
import { resizeToJpeg } from '../../lib/image'
import { useStore } from '../../store'
import type { Maker, OrderStatus, PlacedOrder } from '../../types'
import ConfirmDialog from '../../components/ConfirmDialog'
import MakerAvatar from '../../components/MakerAvatar'
import MakerCover from '../../components/MakerCover'
import QrModal from '../../components/QrModal'
import { MakerStatusBadge, OrderStatusBadge } from '../../components/StatusBadge'
import Tabs from '../../components/Tabs'
import { btnDanger, btnOutline, btnPrimary } from '../../components/forms'
import { MakerReviews } from '../../components/Reviews'
import { LocationEditor, ProductsEditor, ProfileEditor } from './MakerEditors'

type Tab = 'orders' | 'profile' | 'location' | 'products' | 'photos' | 'reviews'

function StatusBanner({ maker }: { maker: Maker }) {
  const { t } = useI18n()
  if (maker.status === 'approved') return null
  const Icon = maker.status === 'pending' ? Hourglass : XCircle
  return (
    <div role="status" className="flex items-start gap-3 rounded-2xl border-2 border-sand-300 bg-sand-100 p-4">
      <Icon size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
      <div>
        <p className="font-semibold"><MakerStatusBadge status={maker.status} /></p>
        <p className="mt-1 text-sm">{t(`dash.maker.banner.${maker.status}`)}</p>
      </div>
    </div>
  )
}

function IncomingOrders({ maker, actor }: { maker: Maker; actor: Actor }) {
  const { t, tr, formatPrice, formatDateTime } = useI18n()
  const { notify } = useStore()
  const orders = ordersForMaker(maker.id)
  const [declining, setDeclining] = useState<PlacedOrder | null>(null)

  function change(o: PlacedOrder, status: OrderStatus) {
    const res = setOrderStatus(actor, o.ref, maker.id, status)
    notify(res.ok ? t('toast.orderUpdated') : t(repoErrorKey(res.error)))
  }

  if (orders.length === 0) {
    return <p className="rounded-xl border border-dashed border-ctrl p-8 text-center text-sm text-ink-soft">{t('dash.maker.orders.none')}</p>
  }
  return (
    <>
      <ul className="space-y-3">
        {orders.map((o) => {
          const lines = o.lines.filter((l) => l.makerId === maker.id)
          const status = o.statusByMaker[maker.id]
          const total = lines.reduce((s, l) => s + l.priceAed * l.qty, 0)
          return (
            <li key={o.ref} className="rounded-2xl border border-line bg-white p-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold"><bdi dir="ltr" className="font-mono">{o.ref}</bdi> · {formatDateTime(o.placedAt)}</p>
                <OrderStatusBadge status={status} />
              </div>
              <p className="mt-2">
                <span className="font-semibold"><bdi>{o.customer}</bdi></span> · <bdi dir="ltr">{o.phone}</bdi> · {t(`emirate.${o.emirate}`)}
              </p>
              <ul className="mt-2 text-ink-soft">
                {lines.map((l) => (
                  <li key={l.productId}>{l.qty} × {tr(l.productName)} ({tr(l.unit)}) · {formatPrice(l.priceAed * l.qty)}</li>
                ))}
              </ul>
              <p className="mt-1 font-semibold">{t('dash.maker.orders.total', { total: formatPrice(total) })}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {status === 'new' && <button type="button" className={btnPrimary} onClick={() => change(o, 'confirmed')}>{t('dash.maker.orders.confirm')}</button>}
                {status === 'confirmed' && <button type="button" className={btnPrimary} onClick={() => change(o, 'fulfilled')}>{t('dash.maker.orders.fulfil')}</button>}
                {(status === 'new' || status === 'confirmed') && <button type="button" className={btnDanger} onClick={() => setDeclining(o)}>{t('dash.maker.orders.decline')}</button>}
              </div>
            </li>
          )
        })}
      </ul>
      {declining && (
        <ConfirmDialog
          title={t('dash.maker.orders.declineTitle')}
          message={t('dash.maker.orders.declineMsg', { ref: declining.ref })}
          confirmLabel={t('dash.maker.orders.decline')}
          onClose={() => setDeclining(null)}
          onConfirm={() => change(declining, 'declined')}
        />
      )}
    </>
  )
}

function PhotoSlot({ maker, actor, kind }: { maker: Maker; actor: Actor; kind: 'portrait' | 'cover' }) {
  const { t } = useI18n()
  const { notify } = useStore()
  const input = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')
  const [removing, setRemoving] = useState(false)
  const has = maker[kind]?.startsWith('data:')

  async function pick(file: File | undefined) {
    if (!file) return
    setError('')
    const res = await resizeToJpeg(file, kind === 'portrait')
    if (!res.ok) {
      setError(t(`dash.maker.photo.err.${res.error}`))
      return
    }
    const saved = setMakerPhoto(actor, maker.id, kind, res.dataUrl)
    notify(saved.ok ? t('toast.photoSaved') : t(repoErrorKey(saved.error)))
    if (input.current) input.current.value = ''
  }

  const id = `photo-${kind}`
  return (
    <div className="space-y-3 rounded-2xl border border-line bg-white p-4">
      <h3 className="font-semibold">{t(`dash.maker.photo.${kind}`)}</h3>
      {kind === 'portrait' ? <MakerAvatar maker={maker} describe className="size-24 text-4xl" /> : <MakerCover maker={maker} seed={`dash-${maker.id}`} className="h-40 rounded-xl" />}
      <div>
        <label htmlFor={id} className={`${btnOutline} cursor-pointer`}>
          <ImageUp size={18} aria-hidden="true" /> {t('dash.maker.photo.choose')}
        </label>
        <input ref={input} id={id} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => void pick(e.target.files?.[0])} />
        <p className="mt-2 text-xs text-ink-soft">{t('dash.maker.photo.hint')}</p>
      </div>
      {error && <p role="alert" className="text-sm font-semibold text-terra-700">{error}</p>}
      {has && (
        <button type="button" className={btnDanger} onClick={() => setRemoving(true)}>
          <Trash2 size={16} aria-hidden="true" /> {t('dash.maker.photo.remove')}
        </button>
      )}
      {removing && (
        <ConfirmDialog
          title={t('dash.maker.photo.removeTitle')}
          message={t('dash.maker.photo.removeMsg')}
          confirmLabel={t('common.remove')}
          onClose={() => setRemoving(false)}
          onConfirm={() => {
            const res = setMakerPhoto(actor, maker.id, kind, undefined)
            notify(res.ok ? t('toast.photoRemoved') : t(repoErrorKey(res.error)))
          }}
        />
      )}
    </div>
  )
}

function PhotosAndQr({ maker, actor }: { maker: Maker; actor: Actor }) {
  const { t } = useI18n()
  const [qr, setQr] = useState(false)
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <PhotoSlot maker={maker} actor={actor} kind="portrait" />
        <PhotoSlot maker={maker} actor={actor} kind="cover" />
      </div>
      <p className="text-sm text-ink-soft">{t('dash.maker.photo.altNote')}</p>
      <section aria-labelledby="qr-h" className="space-y-2 rounded-2xl border border-line bg-white p-4">
        <h3 id="qr-h" className="font-semibold">{t('maker.qr')}</h3>
        <p className="text-sm text-ink-soft">{maker.status === 'approved' ? t('dash.maker.qr.lead') : t('dash.maker.qr.pending')}</p>
        <button type="button" className={btnOutline} onClick={() => setQr(true)}><QrCode size={18} aria-hidden="true" /> {t('maker.qr')}</button>
      </section>
      {qr && <QrModal maker={maker} onClose={() => setQr(false)} />}
    </div>
  )
}

export default function MakerDashboard() {
  const { t, tr } = useI18n()
  usePageTitle(t('dash.maker.title'))
  const { user } = useAuth()
  useMakers()
  useOrders()
  const [tab, setTab] = useState<Tab>('orders')
  const maker = user ? makerOf(user.id) : undefined

  if (!user) return null
  if (!maker) return <p className="rounded-xl border border-dashed border-ctrl p-8 text-center">{t('dash.maker.noProfile')}</p>
  // Passed to every repository call. The repository checks again that this user owns the maker.
  const actor: Actor = { id: user.id, role: user.role }
  const newOrders = ordersForMaker(maker.id).filter((o) => o.statusByMaker[maker.id] === 'new').length

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center gap-4">
        <MakerAvatar maker={maker} className="size-16 text-3xl" />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-3xl font-bold leading-tight">{tr(maker.name)}</h1>
          <p className="text-sm text-ink-soft">{t('dash.maker.title')}</p>
        </div>
        <Link to={`/maker/${maker.id}`} className={`${btnOutline} w-full sm:w-auto`}><Eye size={18} aria-hidden="true" /> {maker.status === 'approved' ? t('dash.maker.viewPublic') : t('dash.maker.preview')}</Link>
      </header>
      <StatusBanner maker={maker} />
      <Tabs
        label={t('dash.maker.title')}
        value={tab}
        onChange={setTab}
        items={[
          { id: 'orders', label: t('dash.maker.tab.orders'), count: newOrders },
          { id: 'profile', label: t('dash.maker.tab.profile') },
          { id: 'location', label: t('dash.maker.tab.location') },
          { id: 'products', label: t('dash.maker.tab.products') },
          { id: 'photos', label: t('dash.maker.tab.photos') },
          { id: 'reviews', label: t('dash.maker.tab.reviews') },
        ]}
      />
      {tab === 'orders' && <IncomingOrders maker={maker} actor={actor} />}
      {tab === 'profile' && <ProfileEditor key={maker.id} maker={maker} actor={actor} />}
      {tab === 'location' && <LocationEditor key={maker.id} maker={maker} actor={actor} />}
      {tab === 'reviews' && <MakerReviews maker={maker} actor={actor} />}
      {tab === 'products' && <ProductsEditor maker={maker} actor={actor} />}
      {tab === 'photos' && <PhotosAndQr maker={maker} actor={actor} />}
    </div>
  )
}
