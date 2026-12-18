import { Link } from 'react-router-dom'
import { MapPin, ChevronRight } from 'lucide-react'
import type { Maker } from '../types'
import { categoryLabel } from '../data/makers'
import MakerArt from './MakerArt'
import { VerifiedBadge } from './Badge'

export default function MakerCard({ maker }: { maker: Maker }) {
  return (
    <li className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm transition hover:shadow-md">
      <Link to={`/maker/${maker.id}`} className="block focus-visible:outline-offset-[-3px]">
        <MakerArt accent={maker.accent} category={maker.category} seed={maker.id} initial={maker.name.charAt(0)} className="h-36" />
        <div className="space-y-2 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <VerifiedBadge verified={maker.verified} />
            <span className="text-xs font-medium text-ink-soft">{categoryLabel[maker.category]}</span>
          </div>
          <h3 className="font-display text-lg font-bold leading-snug">{maker.name}</h3>
          <p className="text-sm text-ink-soft">{maker.tagline}</p>
          <div className="flex items-center justify-between pt-1 text-sm">
            <span className="inline-flex items-center gap-1 text-ink-soft">
              <MapPin size={14} aria-hidden="true" /> {maker.area}
            </span>
            <span className="inline-flex min-h-11 items-center gap-1 font-semibold text-terra-700">
              View story <ChevronRight size={16} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </li>
  )
}
