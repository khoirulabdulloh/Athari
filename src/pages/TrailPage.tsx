import { Link } from 'react-router-dom'
import { CalendarDays, Car, MapPin, Store } from 'lucide-react'
import { trails } from '../data/trails'
import { getMakerById, isPublic, useMakers } from '../data/repository'
import { makerMapLink } from '../components/MakerLocation'
import { safeGoogleMapsUrl } from '../lib/maps'
import { useI18n, usePageTitle } from '../i18n'

export default function TrailPage() {
  const { t, tr } = useI18n()
  usePageTitle(t('title.trail'))
  useMakers()
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold">{t('trail.title')}</h1>
        <p className="mt-1 max-w-2xl text-ink-soft">{t('trail.lead')}</p>
      </header>
      <ul className="grid gap-5 md:grid-cols-2">
        {trails.map((tl) => (
          <li key={tl.id} className="flex flex-col rounded-3xl border border-line bg-white p-5">
            <h2 className="font-display text-xl font-bold">{tr(tl.title)}</h2>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-palm-800">
              <span className="inline-flex items-center gap-1"><Car size={16} aria-hidden="true" /> {tr(tl.driveTime)}</span>
              <span className="inline-flex items-center gap-1"><CalendarDays size={16} aria-hidden="true" /> {t('trail.best', { season: tr(tl.bestSeason) })}</span>
            </p>
            <p className="mt-2 text-sm text-ink-soft">{tr(tl.description)}</p>
            <ol className="mt-4 space-y-2">
              {tl.stops
                // A maker stop that is not publicly approved is left out, so the trail still reads well.
                .filter((s) => s.kind === 'place' || isPublic(getMakerById(s.makerId)))
                .map((s, i) => {
                const maker = s.kind === 'maker' ? getMakerById(s.makerId) : undefined
                return (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-palm-700 text-xs font-bold text-white">{i + 1}</span>
                    <div className="text-sm">
                      {maker ? (
                        <Link to={`/maker/${maker.id}`} className="inline-flex items-center gap-1 py-1 font-semibold text-terra-700 underline">
                          <Store size={14} aria-hidden="true" /> {tr(maker.name)}
                        </Link>
                      ) : (
                        <span className="inline-flex items-center gap-1 py-1 font-semibold">
                          <MapPin size={14} aria-hidden="true" /> {s.kind === 'place' ? tr(s.name) : ''}
                        </span>
                      )}
                      {s.kind === 'place' && s.mapsUrl && safeGoogleMapsUrl(s.mapsUrl) && (
                        <a href={safeGoogleMapsUrl(s.mapsUrl) ?? undefined} target="_blank" rel="noopener noreferrer" aria-label={t('map.linkFor', { name: tr(s.name) })} className="ms-3 inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-palm-700 underline">
                          <MapPin size={12} aria-hidden="true" /> {t('map.link')}
                        </a>
                      )}
                      {maker && makerMapLink(maker) && (
                        <a href={makerMapLink(maker) ?? undefined} target="_blank" rel="noopener noreferrer" aria-label={t('map.linkFor', { name: tr(maker.name) })} className="ms-3 inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-palm-700 underline">
                          <MapPin size={12} aria-hidden="true" /> {t('map.link')}
                        </a>
                      )}
                      <p className="text-ink-soft">{tr(s.note)}</p>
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
