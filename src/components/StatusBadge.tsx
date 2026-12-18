import { CheckCircle2, Clock, PackageCheck, XCircle } from 'lucide-react'
import { useI18n } from '../i18n'
import type { MakerStatus, OrderStatus } from '../types'

const base = 'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold'

// Status is always shown as text plus an icon, never by colour alone.
export function MakerStatusBadge({ status }: { status: MakerStatus }) {
  const { t } = useI18n()
  const map = {
    approved: { cls: 'bg-palm-100 text-palm-800', Icon: CheckCircle2 },
    pending: { cls: 'bg-sand-200 text-ink', Icon: Clock },
    rejected: { cls: 'bg-terra-600 text-white', Icon: XCircle },
    suspended: { cls: 'bg-ink text-white', Icon: XCircle },
  } as const
  const { cls, Icon } = map[status]
  return (
    <span className={`${base} ${cls}`}>
      <Icon size={14} aria-hidden="true" /> {t(`status.maker.${status}`)}
    </span>
  )
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { t } = useI18n()
  const map = {
    new: { cls: 'bg-sand-200 text-ink', Icon: Clock },
    confirmed: { cls: 'bg-palm-100 text-palm-800', Icon: CheckCircle2 },
    fulfilled: { cls: 'bg-palm-700 text-white', Icon: PackageCheck },
    declined: { cls: 'bg-terra-600 text-white', Icon: XCircle },
  } as const
  const { cls, Icon } = map[status]
  return (
    <span className={`${base} ${cls}`}>
      <Icon size={14} aria-hidden="true" /> {t(`status.order.${status}`)}
    </span>
  )
}
