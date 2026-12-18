import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import type { PlacedOrder } from '../types'
import { OrderStatusBadge } from './StatusBadge'

// Customer view of orders: one block per maker, each with its own status.
export default function OrderHistory({ orders }: { orders: PlacedOrder[] }) {
  const { t, tr, formatPrice, formatDateTime } = useI18n()
  return (
    <ul className="space-y-3">
      {orders.map((o) => {
        const makerIds = Object.keys(o.statusByMaker)
        return (
          <li key={o.ref} className="rounded-2xl border border-line bg-white p-4 text-sm">
            <p className="font-semibold">
              <bdi dir="ltr" className="font-mono">{o.ref}</bdi> | {formatPrice(o.totalAed)} | {t(`emirate.${o.emirate}`)}
            </p>
            <p className="text-ink-soft">{formatDateTime(o.placedAt)}</p>
            <ul className="mt-3 space-y-3">
              {makerIds.map((mid) => {
                const lines = o.lines.filter((l) => l.makerId === mid)
                return (
                  <li key={mid} className="rounded-xl bg-palm-50 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link to={`/maker/${mid}`} className="font-semibold text-palm-800 underline">{lines[0] ? tr(lines[0].makerName) : mid}</Link>
                      <OrderStatusBadge status={o.statusByMaker[mid]} />
                    </div>
                    <ul className="mt-1 text-ink-soft">
                      {lines.map((l) => (
                        <li key={l.productId}>{l.qty} × {tr(l.productName)} ({tr(l.unit)}) · {formatPrice(l.priceAed * l.qty)}</li>
                      ))}
                    </ul>
                  </li>
                )
              })}
            </ul>
          </li>
        )
      })}
    </ul>
  )
}
