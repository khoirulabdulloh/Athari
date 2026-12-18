import { Link } from 'react-router-dom'
import { CalendarDays, Car, MapPin, Store } from 'lucide-react'
import { trails } from '../data/trails'
import { getMaker } from '../data/makers'

export default function TrailPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold">Off-peak Al Dhafra Trails</h1>
        <p className="mt-1 max-w-2xl text-ink-soft">
          Short routes that link farms, apiaries, artisans and cultural stops, so the visit does not end with the festival.
          Drive times are rough estimates. Check road and weather conditions before travelling.
        </p>
      </header>
      <ul className="grid gap-5 md:grid-cols-2">
        {trails.map((t) => (
          <li key={t.id} className="flex flex-col rounded-3xl border border-sand-200 bg-white p-5">
            <h2 className="font-display text-xl font-bold">{t.title}</h2>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-palm-800">
              <span className="inline-flex items-center gap-1"><Car size={16} aria-hidden="true" /> {t.driveTime}</span>
              <span className="inline-flex items-center gap-1"><CalendarDays size={16} aria-hidden="true" /> Best: {t.bestSeason}</span>
            </p>
            <p className="mt-2 text-sm text-ink-soft">{t.description}</p>
            <ol className="mt-4 space-y-2">
              {t.stops.map((s, i) => {
                const maker = s.kind === 'maker' ? getMaker(s.makerId) : undefined
                return (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-palm-700 text-xs font-bold text-white">{i + 1}</span>
                    <div className="text-sm">
                      {maker ? (
                        <Link to={`/maker/${maker.id}`} className="inline-flex items-center gap-1 py-1 font-semibold text-terra-700 underline">
                          <Store size={14} aria-hidden="true" /> {maker.name}
                        </Link>
                      ) : (
                        <span className="inline-flex items-center gap-1 py-1 font-semibold">
                          <MapPin size={14} aria-hidden="true" /> {s.kind === 'place' ? s.name : ''}
                        </span>
                      )}
                      <p className="text-ink-soft">{s.note}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </li>
        ))}
      </ul>
    </div>
  )
}
