import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Info, ShoppingBag, Ticket, Trash2, X } from 'lucide-react'
import { getMakerById, isPublic, useMakers, useOrders } from '../data/repository'
import { useAuth } from '../auth'
import type { Emirate, PlacedOrder } from '../types'
import { useStore } from '../store'
import { useI18n, usePageTitle } from '../i18n'
import MakerCover from '../components/MakerCover'
import OrderHistory from '../components/OrderHistory'
import QtyStepper from '../components/QtyStepper'

const emirates: Emirate[] = ['abu-dhabi', 'dubai', 'al-ain', 'al-dhafra']

const inputCls = 'min-h-11 w-full rounded-xl border border-ctrl bg-white px-3 text-base focus:border-palm-700'

function validPhone(v: string): boolean {
  const digits = v.replace(/[\s+()-]/g, '')
  return /^\d{8,15}$/.test(digits)
}

export default function PassPage() {
  const { t, tr, formatPrice, displayName } = useI18n()
  usePageTitle(t('title.pass'))
  const { saved, removeSaved, bag, bagTotal, setQty, removeLine, placeOrder, notify } = useStore()
  const { user } = useAuth()
  useMakers()
  const orders = useOrders().filter((o) => o.customerId === user?.id)
  const [customer, setCustomer] = useState(user?.role === 'customer' ? displayName(user) : '')
  const [phone, setPhone] = useState('')
  const [emirate, setEmirate] = useState<Emirate>('abu-dhabi')
  const [errors, setErrors] = useState<{ customer?: string; phone?: string }>({})
  const [confirmed, setConfirmed] = useState<PlacedOrder | null>(null)

  function submit(e: FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (customer.trim().length < 2) next.customer = t('pass.err.name')
    if (!validPhone(phone)) next.phone = t('pass.err.phone')
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const order = placeOrder(user, { customer: customer.trim(), phone: phone.trim(), emirate })
    if (order) {
      setConfirmed(order)
      notify(t('toast.orderSent', { ref: `\u2066${order.ref}\u2069` }))
    } else {
      notify(t('err.storage'))
    }
  }

  return (
    <div className="space-y-10">
      <header>
        <h1 className="font-display text-3xl font-bold">{t('pass.title')}</h1>
        <p className="mt-1 text-ink-soft">{t('pass.lead')}</p>
      </header>

      {confirmed && (
        <section aria-labelledby="conf-h" className="rounded-3xl border-2 border-palm-600 bg-palm-50 p-5" role="status">
          <h2 id="conf-h" className="flex items-center gap-2 font-display text-xl font-bold text-palm-800">
            <CheckCircle2 aria-hidden="true" /> {t('pass.confirmTitle')}
          </h2>
          <p className="mt-2">
            {t('pass.reference')} <strong dir="ltr" className="inline-block font-mono">{confirmed.ref}</strong> {t('pass.deliverTo', { emirate: t(`emirate.${confirmed.emirate}`), total: formatPrice(confirmed.totalAed) })}
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            {t('pass.confirmNote')}
          </p>
          <button type="button" onClick={() => setConfirmed(null)} className="mt-3 inline-flex min-h-11 items-center gap-1 rounded-lg px-3 font-semibold text-palm-800 hover:bg-palm-100">
            <X size={16} aria-hidden="true" /> {t('pass.dismiss')}
          </button>
        </section>
      )}

      <section aria-labelledby="saved-h" className="space-y-3">
        <h2 id="saved-h" className="font-display text-2xl font-bold">{t('pass.saved', { n: saved.length })}</h2>
        {saved.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ctrl p-8 text-center">
            <Ticket className="mx-auto mb-2 text-terra-600" size={32} aria-hidden="true" />
            <p className="font-semibold">{t('pass.noSaved')}</p>
            <p className="text-sm text-ink-soft">{t('pass.noSavedHint')}</p>
            <Link to="/makers" className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-palm-700 px-5 font-semibold text-white hover:bg-palm-800">
              {t('pass.discover')}
            </Link>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((id) => {
              const m = getMakerById(id)
              if (!isPublic(m)) return null
              if (!m) return null
              return (
                <li key={id} className="overflow-hidden rounded-2xl border border-line bg-white">
                  <MakerCover maker={m} seed={`pass-${m.id}`} showInitial={false} className="h-20" />
                  <div className="flex items-center justify-between gap-2 p-3">
                    <Link to={`/maker/${m.id}`} className="inline-flex min-h-11 flex-col justify-center">
                      <span className="font-semibold text-palm-800 underline">{tr(m.name)}</span>
                      <span className="text-xs text-ink-soft">{tr(m.area)}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeSaved(id)}
                      aria-label={t('pass.removeMaker', { name: tr(m.name) })}
                      className="flex size-11 items-center justify-center rounded-lg text-terra-700 hover:bg-soft"
                    >
                      <Trash2 size={18} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="order-h" className="space-y-4">
        <h2 id="order-h" className="font-display text-2xl font-bold">{t('pass.reorder')}</h2>
        <p className="flex gap-2 rounded-xl bg-soft p-3 text-sm">
          <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          {t('pass.reorderNote')}
        </p>
        {bag.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ctrl p-8 text-center">
            <ShoppingBag className="mx-auto mb-2 text-terra-600" size={32} aria-hidden="true" />
            <p className="font-semibold">{t('pass.bagEmpty')}</p>
            <p className="text-sm text-ink-soft">{t('pass.bagEmptyHint')}</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <ul className="space-y-3">
              {bag.map((l) => {
                const maker = getMakerById(l.makerId)
                const product = maker?.products.find((p) => p.id === l.productId)
                if (!maker || !product) return null
                return (
                  <li key={`${l.makerId}-${l.productId}`} className="rounded-2xl border border-line bg-white p-3">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="font-semibold">{tr(product.name)} <span className="font-normal text-ink-soft">({tr(product.unit)})</span></p>
                        <p className="text-xs text-ink-soft">{tr(maker.name)}</p>
                      </div>
                      <p className="whitespace-nowrap text-sm font-semibold">{formatPrice(product.priceAed * l.qty)}</p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <QtyStepper label={t('qty.label', { name: tr(product.name) })} value={l.qty} onChange={(q) => setQty(l.makerId, l.productId, q)} />
                      <button type="button" onClick={() => removeLine(l.makerId, l.productId)} aria-label={t('common.removeItem', { name: tr(product.name) })} className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-medium text-terra-700 hover:bg-soft">
                        <Trash2 size={16} aria-hidden="true" /> {t('common.remove')}
                      </button>
                    </div>
                  </li>
                )
              })}
              <li className="flex justify-between rounded-2xl bg-palm-50 p-3 font-bold">
                <span>{t('pass.totalEst')}</span>
                <span>{formatPrice(bagTotal)}</span>
              </li>
            </ul>

            {!user ? (
              <div className="space-y-3 self-start rounded-2xl border border-line bg-white p-4">
                <h3 className="font-display text-lg font-bold">{t('pass.login.title')}</h3>
                <p className="text-sm text-ink-soft">{t('pass.login.text')}</p>
                <Link to="/login?next=%2Fpass" className="flex min-h-12 w-full items-center justify-center rounded-xl bg-terra-600 px-4 font-semibold text-white hover:bg-terra-700">{t('pass.login.cta')}</Link>
                <Link to="/register?next=%2Fpass" className="flex min-h-11 w-full items-center justify-center rounded-xl border-2 border-palm-700 px-4 text-sm font-semibold text-palm-700 hover:bg-soft">{t('auth.register')}</Link>
              </div>
            ) : user.role !== 'customer' ? (
              <p role="note" className="flex gap-2 self-start rounded-2xl bg-sand-100 p-4 text-sm font-semibold"><Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> {t('pass.buyersOnly')}</p>
            ) : (
            <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-line bg-white p-4">
              <div>
                <label htmlFor="cust" className="mb-1 block text-sm font-semibold">{t('pass.f.name')}</label>
                <input id="cust" className={inputCls} value={customer} onChange={(e) => setCustomer(e.target.value)} autoComplete="name" aria-invalid={!!errors.customer} aria-describedby={errors.customer ? 'cust-err' : undefined} />
                {errors.customer && <p id="cust-err" className="mt-1 text-sm font-medium text-terra-700">{errors.customer}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-sm font-semibold">{t('pass.f.phone')}</label>
                <input id="phone" type="tel" inputMode="tel" className={`${inputCls} rtl:text-end`} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder={t('pass.f.phonePh')} dir="ltr" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} />
                {errors.phone && <p id="phone-err" className="mt-1 text-sm font-medium text-terra-700">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="emirate" className="mb-1 block text-sm font-semibold">{t('pass.f.emirate')}</label>
                <select id="emirate" className={inputCls} value={emirate} onChange={(e) => setEmirate(e.target.value as Emirate)}>
                  {emirates.map((e) => (
                    <option key={e} value={e}>{t(`emirate.${e}`)}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="min-h-12 w-full rounded-xl bg-terra-600 px-4 font-semibold text-white hover:bg-terra-700">
                {t('pass.f.submit')}
              </button>
            </form>
            )}
          </div>
        )}
      </section>

      {user?.role === 'customer' && orders.length > 0 && (
        <section aria-labelledby="hist-h" className="space-y-3">
          <h2 id="hist-h" className="font-display text-2xl font-bold">{t('pass.history')}</h2>
          <OrderHistory orders={orders} />
        </section>
      )}
    </div>
  )
}
