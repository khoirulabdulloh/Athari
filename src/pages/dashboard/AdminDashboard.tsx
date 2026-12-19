import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Database, QrCode, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../auth'
import { repoErrorKey } from '../../data/errors'
import { setMakerStatus, setMakerVerified, useMakers, useOrders } from '../../data/repository'
import type { Actor } from '../../data/repository'
import { useI18n, usePageTitle } from '../../i18n'
import { useStore } from '../../store'
import type { Maker, MakerStatus, PlacedOrder, PublicUser } from '../../types'
import ConfirmDialog from '../../components/ConfirmDialog'
import DataList from '../../components/DataList'
import { MakerStatusBadge, OrderStatusBadge } from '../../components/StatusBadge'
import Tabs from '../../components/Tabs'
import { AdminReviews } from '../../components/Reviews'
import QrModal from '../../components/QrModal'
import { btnDanger, btnOutline } from '../../components/forms'

type Tab = 'overview' | 'makers' | 'users' | 'orders' | 'reviews' | 'data'

type Pending =
  | { kind: 'status'; maker: Maker; status: MakerStatus }
  | { kind: 'verified'; maker: Maker; value: boolean }
  | { kind: 'disable'; user: PublicUser; value: boolean }
  | { kind: 'reset' }

export default function AdminDashboard() {
  const { t, tr, formatPrice, formatDateTime, displayName } = useI18n()
  usePageTitle(t('dash.admin.title'))
  const { user, users, setDisabled, logout } = useAuth()
  const { notify } = useStore()
  const { all } = useMakers()
  const orders = useOrders()
  const [tab, setTab] = useState<Tab>('overview')
  const [pending, setPending] = useState<Pending | null>(null)
  const [landingQr, setLandingQr] = useState(false)
  if (!user) return null
  const actor: Actor = { id: user.id, role: user.role }
  const count = (s: MakerStatus) => all.filter((m) => m.status === s).length

  function run(p: Pending) {
    if (p.kind === 'status') {
      const r = setMakerStatus(actor, p.maker.id, p.status)
      notify(r.ok ? t('toast.makerStatus') : t(repoErrorKey(r.error)))
    } else if (p.kind === 'verified') {
      const r = setMakerVerified(actor, p.maker.id, p.value)
      notify(r.ok ? t('toast.makerStatus') : t(repoErrorKey(r.error)))
    } else if (p.kind === 'disable') {
      const r = setDisabled(p.user.id, p.value)
      notify(r.ok ? t('toast.userUpdated') : t('err.forbidden'))
    } else {
      // Clear every Athari key, then reload: demo accounts and sample makers are seeded again on start.
      Object.keys(window.localStorage).filter((k) => k.startsWith('athari.')).forEach((k) => window.localStorage.removeItem(k))
      logout()
      window.location.hash = '#/'
      window.location.reload()
    }
  }

  const confirmText = (p: Pending): { title: string; message: string; label: string; word?: string } => {
    if (p.kind === 'status') return { title: t(`dash.admin.confirm.${p.status}`), message: t('dash.admin.confirm.makerMsg', { name: tr(p.maker.name) }), label: t(`dash.admin.act.${p.status}`) }
    if (p.kind === 'verified') return { title: t('dash.admin.confirm.verified'), message: t('dash.admin.confirm.makerMsg', { name: tr(p.maker.name) }), label: p.value ? t('dash.admin.act.verify') : t('dash.admin.act.unverify') }
    if (p.kind === 'disable') return { title: t(p.value ? 'dash.admin.confirm.disable' : 'dash.admin.confirm.enable'), message: t('dash.admin.confirm.userMsg', { name: displayName(p.user) }), label: t(p.value ? 'dash.admin.act.disable' : 'dash.admin.act.enable') }
    return { title: t('dash.admin.reset.title'), message: t('dash.admin.reset.msg'), label: t('dash.admin.reset.button'), word: 'RESET' }
  }

  const stat = (label: string, value: number) => (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="text-3xl font-bold text-palm-700">{value}</p>
      <p className="text-sm text-ink-soft">{label}</p>
    </div>
  )

  const small = 'min-h-11 rounded-lg border border-ctrl bg-white px-3 text-sm font-semibold hover:bg-soft'
  const makerActions = (m: Maker) => (
    <div className="flex flex-wrap justify-end gap-1.5">
      {(m.status === 'pending' || m.status === 'rejected' || m.status === 'suspended') && (
        <button type="button" className={small} onClick={() => setPending({ kind: 'status', maker: m, status: 'approved' })}>{t(m.status === 'suspended' ? 'dash.admin.act.reinstate' : 'dash.admin.act.approved')}</button>
      )}
      {m.status === 'pending' && <button type="button" className={small} onClick={() => setPending({ kind: 'status', maker: m, status: 'rejected' })}>{t('dash.admin.act.rejected')}</button>}
      {m.status === 'approved' && <button type="button" className={small} onClick={() => setPending({ kind: 'status', maker: m, status: 'suspended' })}>{t('dash.admin.act.suspended')}</button>}
      <button type="button" className={small} onClick={() => setPending({ kind: 'verified', maker: m, value: !m.verified })}>{m.verified ? t('dash.admin.act.unverify') : t('dash.admin.act.verify')}</button>
    </div>
  )

  const ordersTotal = orders.reduce((s, o) => s + o.totalAed, 0)
  const confirm = pending ? confirmText(pending) : null

  return (
    <div className="space-y-5">
      <header>
        <h1 className="font-display text-3xl font-bold">{t('dash.admin.title')}</h1>
        <p className="mt-1 text-ink-soft">{t('dash.admin.lead')}</p>
      </header>
      <Tabs
        label={t('dash.admin.title')}
        value={tab}
        onChange={setTab}
        items={[
          { id: 'overview', label: t('dash.admin.tab.overview') },
          { id: 'makers', label: t('dash.admin.tab.makers'), count: count('pending') },
          { id: 'users', label: t('dash.admin.tab.users') },
          { id: 'orders', label: t('dash.admin.tab.orders') },
          { id: 'reviews', label: t('dash.admin.tab.reviews') },
          { id: 'data', label: t('dash.admin.tab.data') },
        ]}
      />

      {tab === 'overview' && (
        <section aria-label={t('dash.admin.tab.overview')} className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {stat(t('dash.admin.stat.users'), users.length)}
          {stat(t('status.maker.approved'), count('approved'))}
          {stat(t('status.maker.pending'), count('pending'))}
          {stat(t('status.maker.rejected'), count('rejected'))}
          {stat(t('status.maker.suspended'), count('suspended'))}
          {stat(t('dash.admin.stat.orders'), orders.length)}
          <div className="col-span-2 rounded-2xl border border-line bg-white p-4">
            <p className="text-3xl font-bold text-palm-700">{formatPrice(ordersTotal)}</p>
            <p className="text-sm text-ink-soft">{t('dash.admin.stat.value')}</p>
          </div>
          <div className="col-span-2 flex flex-col justify-between gap-2 rounded-2xl border border-line bg-white p-4 md:col-span-4 md:flex-row md:items-center">
            <div>
              <h2 className="font-semibold">{t('dash.admin.landingQr.title')}</h2>
              <p className="text-sm text-ink-soft">{t('dash.admin.landingQr.lead')}</p>
            </div>
            <button type="button" className={btnOutline} onClick={() => setLandingQr(true)}>
              <QrCode size={18} aria-hidden="true" /> {t('dash.admin.landingQr.show')}
            </button>
          </div>
        </section>
      )}

      {tab === 'makers' && (
        <DataList
          caption={t('dash.admin.tab.makers')}
          rows={all}
          rowKey={(m) => m.id}
          empty={t('dash.admin.none')}
          columns={[
            { header: t('dash.admin.col.maker'), primary: true, cell: (m) => <Link to={`/maker/${m.id}`} className="font-semibold text-palm-800 underline">{tr(m.name)}</Link> },
            { header: t('dash.admin.col.owner'), cell: (m) => (m.listing === 'unclaimed' ? t('listing.unclaimed') : m.owner ? tr(m.owner) : '-') },
            { header: t('dash.admin.col.area'), cell: (m) => tr(m.area) },
            { header: t('dash.admin.col.status'), cell: (m) => <MakerStatusBadge status={m.status} /> },
            { header: t('dash.admin.col.verified'), cell: (m) => (m.verified ? t('common.yes') : t('common.no')) },
            { header: t('dash.admin.col.actions'), cell: makerActions },
          ]}
        />
      )}

      {tab === 'users' && (
        <DataList
          caption={t('dash.admin.tab.users')}
          rows={users}
          rowKey={(u) => u.id}
          empty={t('dash.admin.none')}
          columns={[
            { header: t('auth.name'), primary: true, cell: (u) => <bdi>{displayName(u)}</bdi> },
            { header: t('auth.email'), cell: (u) => <bdi dir="ltr">{u.email}</bdi> },
            { header: t('account.role'), cell: (u) => t(`role.${u.role}`) },
            { header: t('account.created'), cell: (u) => formatDateTime(u.createdAt) },
            { header: t('dash.admin.col.status'), cell: (u) => (u.disabled ? t('dash.admin.disabled') : t('dash.admin.active')) },
            {
              header: t('dash.admin.col.actions'),
              cell: (u) =>
                u.id === user.id ? (
                  <span className="text-xs text-ink-soft">{t('dash.admin.you')}</span>
                ) : (
                  <button type="button" className={small} onClick={() => setPending({ kind: 'disable', user: u, value: !u.disabled })}>
                    {u.disabled ? t('dash.admin.act.enable') : t('dash.admin.act.disable')}
                  </button>
                ),
            },
          ]}
        />
      )}

      {tab === 'orders' && (
        <DataList<PlacedOrder>
          caption={t('dash.admin.tab.orders')}
          rows={orders}
          rowKey={(o) => o.ref}
          empty={t('dash.admin.none')}
          columns={[
            { header: t('dash.admin.col.ref'), primary: true, cell: (o) => <bdi dir="ltr" className="font-mono">{o.ref}</bdi> },
            { header: t('dash.admin.col.date'), cell: (o) => formatDateTime(o.placedAt) },
            { header: t('dash.admin.col.customer'), cell: (o) => <><bdi>{o.customer}</bdi> · {t(`emirate.${o.emirate}`)}</> },
            { header: t('dash.admin.col.total'), cell: (o) => formatPrice(o.totalAed) },
            {
              header: t('dash.admin.col.status'),
              cell: (o) => (
                <ul className="space-y-1">
                  {Object.entries(o.statusByMaker).map(([mid, st]) => (
                    <li key={mid} className="flex flex-wrap items-center justify-end gap-2">
                      <span>{tr(o.lines.find((l) => l.makerId === mid)?.makerName ?? { en: mid, ar: mid })}</span>
                      <OrderStatusBadge status={st} />
                    </li>
                  ))}
                </ul>
              ),
            },
          ]}
        />
      )}

      {tab === 'reviews' && <AdminReviews actor={actor} />}

      {tab === 'data' && (
        <section aria-labelledby="reset-h" className="space-y-3 rounded-2xl border-2 border-terra-700 bg-white p-4">
          <h2 id="reset-h" className="flex items-center gap-2 font-display text-xl font-bold"><Database size={20} aria-hidden="true" /> {t('dash.admin.reset.title')}</h2>
          <p className="text-sm">{t('dash.admin.reset.lead')}</p>
          <button type="button" className={btnDanger} onClick={() => setPending({ kind: 'reset' })}>{t('dash.admin.reset.button')}</button>
          <p className="flex items-start gap-2 text-xs text-ink-soft"><ShieldCheck size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> {t('auth.honesty')}</p>
        </section>
      )}

      {landingQr && <QrModal onClose={() => setLandingQr(false)} />}
      {pending && confirm && (
        <ConfirmDialog
          title={confirm.title}
          message={confirm.message}
          confirmLabel={confirm.label}
          requireText={confirm.word}
          danger={pending.kind === 'reset' || (pending.kind === 'status' && pending.status !== 'approved')}
          onClose={() => setPending(null)}
          onConfirm={() => run(pending)}
        />
      )}
    </div>
  )
}
