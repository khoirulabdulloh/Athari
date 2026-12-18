import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Info, ShoppingBag, Ticket, Trash2, X } from 'lucide-react'
import { getMaker } from '../data/makers'
import type { Emirate, PlacedOrder } from '../types'
import { useStore } from '../store'
import MakerArt from '../components/MakerArt'
import QtyStepper from '../components/QtyStepper'

const emirates: Emirate[] = ['Abu Dhabi', 'Dubai', 'Al Ain', 'Al Dhafra']

const inputCls = 'min-h-11 w-full rounded-xl border border-[#8a7447] bg-white px-3 text-base focus:border-palm-700'

function validPhone(v: string): boolean {
  const digits = v.replace(/[\s+()-]/g, '')
  return /^\d{8,15}$/.test(digits)
}

export default function PassPage() {
  const { saved, removeSaved, bag, bagTotal, setQty, removeLine, orders, placeOrder, notify } = useStore()
  const [customer, setCustomer] = useState('')
  const [phone, setPhone] = useState('')
  const [emirate, setEmirate] = useState<Emirate>('Abu Dhabi')
  const [errors, setErrors] = useState<{ customer?: string; phone?: string }>({})
  const [confirmed, setConfirmed] = useState<PlacedOrder | null>(null)

  function submit(e: FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (customer.trim().length < 2) next.customer = 'Please enter your name.'
    if (!validPhone(phone)) next.phone = 'Enter a phone number with 8 to 15 digits.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const order = placeOrder({ customer: customer.trim(), phone: phone.trim(), emirate })
    if (order) {
      setConfirmed(order)
      notify(`Order request ${order.ref} sent`)
    }
  }

  return (
    <div className="space-y-10">
      <header>
        <h1 className="font-display text-3xl font-bold">My Pass</h1>
        <p className="mt-1 text-ink-soft">The makers you met at the festival, and the re-order requests you want to send them.</p>
      </header>

      {confirmed && (
        <section aria-labelledby="conf-h" className="rounded-3xl border-2 border-palm-600 bg-palm-50 p-5" role="status">
          <h2 id="conf-h" className="flex items-center gap-2 font-display text-xl font-bold text-palm-800">
            <CheckCircle2 aria-hidden="true" /> Order request sent (simulated)
          </h2>
          <p className="mt-2">
            Reference <strong className="font-mono">{confirmed.ref}</strong> for delivery to {confirmed.emirate}. Total AED {confirmed.totalAed}.
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            Nothing was charged and no maker was contacted. In the roadmap, makers confirm each request by WhatsApp before any payment.
          </p>
          <button type="button" onClick={() => setConfirmed(null)} className="mt-3 inline-flex min-h-11 items-center gap-1 rounded-lg px-3 font-semibold text-palm-800 hover:bg-palm-100">
            <X size={16} aria-hidden="true" /> Dismiss
          </button>
        </section>
      )}

      <section aria-labelledby="saved-h" className="space-y-3">
        <h2 id="saved-h" className="font-display text-2xl font-bold">Saved makers ({saved.length})</h2>
        {saved.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-sand-300 p-8 text-center">
            <Ticket className="mx-auto mb-2 text-terra-600" size={32} aria-hidden="true" />
            <p className="font-semibold">No makers saved yet</p>
            <p className="text-sm text-ink-soft">Scan a booth QR code at the festival, or save makers while browsing.</p>
            <Link to="/" className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-palm-700 px-5 font-semibold text-white hover:bg-palm-800">
              Discover makers
            </Link>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((id) => {
              const m = getMaker(id)
              if (!m) return null
              return (
                <li key={id} className="overflow-hidden rounded-2xl border border-sand-200 bg-white">
                  <MakerArt accent={m.accent} category={m.category} seed={`pass-${m.id}`} initial={m.name.charAt(0)} className="h-20" />
                  <div className="flex items-center justify-between gap-2 p-3">
                    <Link to={`/maker/${m.id}`} className="inline-flex min-h-11 flex-col justify-center">
                      <span className="font-semibold text-palm-800 underline">{m.name}</span>
                      <span className="text-xs text-ink-soft">{m.area}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeSaved(id)}
                      aria-label={`Remove ${m.name} from My Pass`}
                      className="flex size-11 items-center justify-center rounded-lg text-terra-700 hover:bg-sand-100"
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
        <h2 id="order-h" className="font-display text-2xl font-bold">Post-festival re-order</h2>
        <p className="flex gap-2 rounded-xl bg-sand-100 p-3 text-sm">
          <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          Payment is simulated in this demo. In the roadmap, each maker confirms your request by WhatsApp before anything is paid.
        </p>
        {bag.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-sand-300 p-8 text-center">
            <ShoppingBag className="mx-auto mb-2 text-terra-600" size={32} aria-hidden="true" />
            <p className="font-semibold">Your order bag is empty</p>
            <p className="text-sm text-ink-soft">Open a maker and tap Re-Order / Request Batch.</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <ul className="space-y-3">
              {bag.map((l) => {
                const maker = getMaker(l.makerId)
                const product = maker?.products.find((p) => p.id === l.productId)
                if (!maker || !product) return null
                return (
                  <li key={`${l.makerId}-${l.productId}`} className="rounded-2xl border border-sand-200 bg-white p-3">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="font-semibold">{product.name} <span className="font-normal text-ink-soft">({product.unit})</span></p>
                        <p className="text-xs text-ink-soft">{maker.name}</p>
                      </div>
                      <p className="whitespace-nowrap text-sm font-semibold">AED {product.priceAed * l.qty}</p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <QtyStepper label={`Quantity of ${product.name}`} value={l.qty} onChange={(q) => setQty(l.makerId, l.productId, q)} />
                      <button type="button" onClick={() => removeLine(l.makerId, l.productId)} aria-label={`Remove ${product.name}`} className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-medium text-terra-700 hover:bg-sand-100">
                        <Trash2 size={16} aria-hidden="true" /> Remove
                      </button>
                    </div>
                  </li>
                )
              })}
              <li className="flex justify-between rounded-2xl bg-palm-50 p-3 font-bold">
                <span>Total (estimate)</span>
                <span>AED {bagTotal}</span>
              </li>
            </ul>

            <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-sand-200 bg-white p-4">
              <div>
                <label htmlFor="cust" className="mb-1 block text-sm font-semibold">Your name</label>
                <input id="cust" className={inputCls} value={customer} onChange={(e) => setCustomer(e.target.value)} autoComplete="name" aria-invalid={!!errors.customer} aria-describedby={errors.customer ? 'cust-err' : undefined} />
                {errors.customer && <p id="cust-err" className="mt-1 text-sm font-medium text-terra-700">{errors.customer}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-sm font-semibold">Phone (for WhatsApp confirmation)</label>
                <input id="phone" type="tel" inputMode="tel" className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="+971 50 000 0000" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} />
                {errors.phone && <p id="phone-err" className="mt-1 text-sm font-medium text-terra-700">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="emirate" className="mb-1 block text-sm font-semibold">Deliver to emirate</label>
                <select id="emirate" className={inputCls} value={emirate} onChange={(e) => setEmirate(e.target.value as Emirate)}>
                  {emirates.map((e) => (
                    <option key={e}>{e}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="min-h-12 w-full rounded-xl bg-terra-600 px-4 font-semibold text-white hover:bg-terra-700">
                Request Order
              </button>
            </form>
          </div>
        )}
      </section>

      {orders.length > 0 && (
        <section aria-labelledby="hist-h" className="space-y-3">
          <h2 id="hist-h" className="font-display text-2xl font-bold">Order history (this device)</h2>
          <ul className="space-y-2">
            {orders.map((o) => (
              <li key={o.ref} className="rounded-2xl border border-sand-200 bg-white p-3 text-sm">
                <p className="font-semibold">
                  <span className="font-mono">{o.ref}</span> | AED {o.totalAed} | {o.emirate}
                </p>
                <p className="text-ink-soft">
                  {new Date(o.placedAt).toLocaleString()} | {o.lines.map((l) => `${l.qty} x ${l.productName}`).join(', ')}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
