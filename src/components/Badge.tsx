import { BadgeCheck, Clock, Store } from 'lucide-react'
import { useI18n } from '../i18n'

export function VerifiedBadge({ verified }: { verified: boolean }) {
  const { t } = useI18n()
  return verified ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-palm-100 px-2.5 py-1 text-xs font-semibold text-palm-800">
      <BadgeCheck size={14} aria-hidden="true" /> {t('badge.verified')}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-sand-200 px-2.5 py-1 text-xs font-semibold text-ink">
      <Clock size={14} aria-hidden="true" /> {t('badge.pending')}
    </span>
  )
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-soft px-2.5 py-1 text-xs font-medium text-ink-soft">
      {children}
    </span>
  )
}

/** Neutral badge for real places that are listed from Google Maps but not yet claimed by their owner. */
export function UnclaimedBadge() {
  const { t } = useI18n()
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-soft px-2.5 py-1 text-xs font-semibold text-ink">
      <Store size={14} aria-hidden="true" /> {t('listing.unclaimed')}
    </span>
  )
}
