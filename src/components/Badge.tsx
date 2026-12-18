import { BadgeCheck, Clock } from 'lucide-react'

export function VerifiedBadge({ verified }: { verified: boolean }) {
  return verified ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-palm-100 px-2.5 py-1 text-xs font-semibold text-palm-800">
      <BadgeCheck size={14} aria-hidden="true" /> Verified maker (sample)
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-sand-200 px-2.5 py-1 text-xs font-semibold text-ink">
      <Clock size={14} aria-hidden="true" /> Verification pending
    </span>
  )
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-sand-100 px-2.5 py-1 text-xs font-medium text-ink-soft">
      {children}
    </span>
  )
}
