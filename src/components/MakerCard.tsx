import { Link } from 'react-router-dom'
import { MapPin, ChevronRight } from 'lucide-react'
import type { Maker } from '../types'
import { getCategory } from '../data/makers'
import { useI18n } from '../i18n'
import MakerAvatar from './MakerAvatar'
import MakerCover from './MakerCover'
import { UnclaimedBadge, VerifiedBadge } from './Badge'
import { RatingSummary } from './Reviews'

export default function MakerCard({ maker }: { maker: Maker }) {
  const { t, tr } = useI18n()
  return (
    <li className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:shadow-md">
      <Link to={`/maker/${maker.id}`} className="block focus-visible:outline-offset-[-3px]">
        <MakerCover maker={maker} seed={maker.id} showInitial={false} className="h-36" />
        <div className="relative space-y-2 px-4 pb-4 pt-9">
          <MakerAvatar maker={maker} className="absolute -top-7 start-4 size-14 text-2xl" />
          <div className="flex flex-wrap items-center gap-2">
            {maker.listing === 'unclaimed' ? <UnclaimedBadge /> : <VerifiedBadge verified={maker.verified} />}
            <span className="text-xs font-medium text-ink-soft">{tr(getCategory(maker.category).label)}</span>
          </div>
          <h3 className="font-display text-lg font-bold leading-snug">{tr(maker.name)}</h3>
          {maker.listing !== 'unclaimed' && <RatingSummary makerId={maker.id} />}
          <p className="text-sm text-ink-soft">{tr(maker.tagline)}</p>
          <div className="flex items-center justify-between pt-1 text-sm">
            <span className="inline-flex items-center gap-1 text-ink-soft">
              <MapPin size={14} aria-hidden="true" /> {tr(maker.area)}
            </span>
            <span className="inline-flex min-h-11 items-center gap-1 font-semibold text-terra-700">
              {t('card.viewStory')} <ChevronRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </li>
  )
}
