import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUp, CalendarDays, Car, Check, ExternalLink, MapPin, Plus, Route, Store, Trash2 } from 'lucide-react'
import { trails } from '../data/trails'
import { getMakerById, isPublic, useMakers } from '../data/repository'
import { getPlace, places, placePhotoUrl } from '../data/places'
import { makerMapLink } from '../components/MakerLocation'
import ConfirmDialog from '../components/ConfirmDialog'
import MakerAvatar from '../components/MakerAvatar'
import { btnDanger, btnOutline, btnPrimary } from '../components/forms'
import { MAX_STOPS, myTrail, stopExists, useMyTrail, type MyStop } from '../lib/myTrail'
import { mapsRouteUrl } from '../lib/maps'
import { useStore } from '../store'
import { useI18n, usePageTitle } from '../i18n'
import type { Maker, Trail } from '../types'

const stopKey = (s: MyStop) => `${s.k}:${s.id}`
const placeMapUrl = (q: string) => mapsRouteUrl([q])

/** Text or "lat,lng" that Google Maps understands for a maker. Sample makers only have a town-level point. */
function makerQuery(m: Maker): string {
  const l = m.location
  if (l && typeof l.lat === 'number' && typeof l.lng === 'number') return `${l.lat},${l.lng}`
  // A vague address such as "Unnamed Road" makes a poor search: use the name and town instead.
  const addr = l?.address.en
  return addr && !/^unnamed/i.test(addr) ? `${m.name.en}, ${addr}` : `${m.name.en}, ${m.area.en}, Abu Dhabi`
}

function PlaceThumb({ photo, alt }: { photo?: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  if (photo && !failed) {
    return <img src={placePhotoUrl(photo)} alt={alt} width={1200} height={620} loading="lazy" decoding="async" onError={() => setFailed(true)} className="block h-36 w-full object-cover" />
  }
  return (
    <div className="grid h-36 w-full place-items-center bg-soft text-palm-700" role="img" aria-label={alt}>
      <MapPin size={40} aria-hidden="true" />
    </div>
  )
}

export default function TrailPage() {
  const { t, tr } = useI18n()
  usePageTitle(t('title.trail'))
  const { approved } = useMakers()
  const { notify } = useStore()
  const mine = useMyTrail().filter(stopExists)
  const heading = useRef<HTMLHeadingElement>(null)
  const [confirm, setConfirm] = useState<null | { kind: 'clear' } | { kind: 'use'; trail: Trail }>(null)

  const has = (s: MyStop) => mine.some((o) => stopKey(o) === stopKey(s))
  const nameOf = (s: MyStop) => (s.k === 'm' ? tr(getMakerById(s.id)!.name) : tr(getPlace(s.id)!.name))

  function add(s: MyStop) {
    const r = myTrail.add(s)
    if (r === 'added') notify(t('trail.addedToast', { name: nameOf(s) }))
    else if (r === 'duplicate') notify(t('trail.dupToast', { name: nameOf(s) }))
    else if (r === 'full') notify(t('trail.fullToast', { max: MAX_STOPS }))
    else notify(t('trail.saveFailed'))
  }

  function copyTrail(tl: Trail) {
    const stops: MyStop[] = []
    for (const s of tl.stops) {
      const st: MyStop | null = s.kind === 'maker' ? { k: 'm', id: s.makerId } : s.placeId ? { k: 'p', id: s.placeId } : null
      if (st && stopExists(st)) stops.push(st)
    }
    if (myTrail.replace(stops)) notify(t('trail.copied'))
    else notify(t('trail.saveFailed'))
  }

  const queries = mine.map((s) => (s.k === 'm' ? makerQuery(getMakerById(s.id)!) : getPlace(s.id)!.mapsQuery))
  const routeUrl = mapsRouteUrl(queries)
  const publicMakers = approved.filter((m) => isPublic(m))

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold">{t('trail.title')}</h1>
        <p className="mt-1 max-w-2xl text-ink-soft">{t('trail.lead')}</p>
      </header>

      <section aria-labelledby="mytrail-h" className="rounded-3xl border-2 border-palm-600 bg-palm-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="mytrail-h" ref={heading} tabIndex={-1} className="flex items-center gap-2 font-display text-2xl font-bold outline-none">
            <Route size={22} aria-hidden="true" /> {t('trail.my')}
          </h2>
          <p className="text-sm font-medium text-palm-800" aria-live="polite">{t('trail.count', { n: mine.length, max: MAX_STOPS })}</p>
        </div>
        <p className="mt-1 text-sm text-ink-soft">{t('trail.myLead')}</p>

        {mine.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-ctrl bg-white p-4 text-sm text-ink-soft">{t('trail.empty')}</p>
        ) : (
          <>
            <ol className="mt-4 space-y-2">
              {mine.map((s, i) => {
                const maker = s.k === 'm' ? getMakerById(s.id) : undefined
                const name = nameOf(s)
                return (
                  <li key={stopKey(s)} className="flex items-center gap-2 rounded-2xl border border-line bg-white p-2 ps-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-palm-700 text-xs font-bold text-white">{i + 1}</span>
                    <div className="min-w-0 flex-1 text-sm">
                      {maker ? (
                        <Link to={`/maker/${maker.id}`} className="inline-flex min-h-11 items-center gap-1 break-words font-semibold text-terra-700 underline">
                          <Store size={14} aria-hidden="true" /> {name}
                        </Link>
                      ) : (
                        <span className="inline-flex min-h-11 items-center gap-1 break-words font-semibold">
                          <MapPin size={14} aria-hidden="true" /> {name}
                        </span>
                      )}
                    </div>
                    <div className="flex shrink-0">
                      <button type="button" disabled={i === 0} onClick={() => myTrail.move(i, -1)} aria-label={t('trail.up', { name })} className="grid size-11 place-items-center rounded-lg hover:bg-soft disabled:opacity-30">
                        <ArrowUp size={18} aria-hidden="true" />
                      </button>
                      <button type="button" disabled={i === mine.length - 1} onClick={() => myTrail.move(i, 1)} aria-label={t('trail.down', { name })} className="grid size-11 place-items-center rounded-lg hover:bg-soft disabled:opacity-30">
                        <ArrowDown size={18} aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => myTrail.remove(s)} aria-label={t('trail.remove', { name })} className="grid size-11 place-items-center rounded-lg text-terra-700 hover:bg-soft">
                        <Trash2 size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                )
              })}
            </ol>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              {routeUrl && (
                <a href={routeUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                  <ExternalLink size={18} aria-hidden="true" /> {t('trail.openMaps')}
                </a>
              )}
              <button type="button" onClick={() => setConfirm({ kind: 'clear' })} className={btnDanger}>
                <Trash2 size={18} aria-hidden="true" /> {t('trail.clear')}
              </button>
            </div>
            <p className="mt-3 text-xs text-ink-soft">{t('trail.mapsNote')}</p>
          </>
        )}
      </section>

      <section aria-labelledby="add-h" className="space-y-4">
        <h2 id="add-h" className="font-display text-2xl font-bold">{t('trail.addStops')}</h2>

        <h3 className="font-semibold">{t('trail.places')}</h3>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p) => {
            const s: MyStop = { k: 'p', id: p.id }
            const inTrail = has(s)
            const name = tr(p.name)
            return (
              <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
                <PlaceThumb photo={p.photo} alt={name} />
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <h4 className="font-display text-lg font-bold">{name}</h4>
                  <p className="text-sm text-ink-soft">{tr(p.blurb)}</p>
                  {p.photo && p.photoCredit && <p className="text-xs text-ink-soft">{tr(p.photoCredit)}</p>}
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                    <button type="button" disabled={inTrail} aria-label={t('trail.addFor', { name })} onClick={() => add(s)} className={inTrail ? `${btnOutline} opacity-70` : btnPrimary}>
                      {inTrail ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />} {inTrail ? t('trail.in') : t('trail.add')}
                    </button>
                    <a href={placeMapUrl(p.mapsQuery) ?? undefined} target="_blank" rel="noopener noreferrer" aria-label={t('trail.mapPlace', { name })} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 text-sm font-semibold text-palm-700 underline">
                      <MapPin size={14} aria-hidden="true" /> {t('map.link')}
                    </a>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <h3 className="pt-2 font-semibold">{t('trail.makers')}</h3>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {publicMakers.map((m) => {
            const s: MyStop = { k: 'm', id: m.id }
            const inTrail = has(s)
            const name = tr(m.name)
            return (
              <li key={m.id} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2 ps-3">
                <MakerAvatar maker={m} className="size-10 shrink-0 text-lg" />
                <div className="min-w-0 flex-1">
                  <Link to={`/maker/${m.id}`} className="flex min-h-11 items-center break-words text-sm font-semibold text-terra-700 underline">{name}</Link>
                  <p className="text-xs text-ink-soft">{tr(m.area)}</p>
                </div>
                <button type="button" disabled={inTrail} aria-label={t('trail.addFor', { name })} onClick={() => add(s)} className={inTrail ? `${btnOutline} opacity-70` : btnPrimary}>
                  {inTrail ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />} {inTrail ? t('trail.in') : t('trail.add')}
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="sug-h" className="space-y-4">
        <h2 id="sug-h" className="font-display text-2xl font-bold">{t('trail.suggested')}</h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {trails.map((tl) => (
            <li key={tl.id} className="flex flex-col rounded-3xl border border-line bg-white p-5">
              <h3 className="font-display text-xl font-bold">{tr(tl.title)}</h3>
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
                            <Link to={`/maker/${maker.id}`} className="inline-flex min-h-11 items-center gap-1 font-semibold text-terra-700 underline">
                              <Store size={14} aria-hidden="true" /> {tr(maker.name)}
                            </Link>
                          ) : (
                            <span className="inline-flex items-center gap-1 py-1 font-semibold">
                              <MapPin size={14} aria-hidden="true" /> {s.kind === 'place' ? tr(s.name) : ''}
                            </span>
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
              <button type="button" onClick={() => (mine.length > 0 ? setConfirm({ kind: 'use', trail: tl }) : copyTrail(tl))} className={`${btnOutline} mt-4 self-start`}>
                <Route size={16} aria-hidden="true" /> {t('trail.use')}
              </button>
            </li>
          ))}
        </ul>
      </section>

      {confirm?.kind === 'clear' && (
        <ConfirmDialog
          title={t('trail.clearTitle')}
          message={t('trail.clearMsg')}
          confirmLabel={t('trail.clear')}
          onConfirm={() => {
            myTrail.clear()
            setConfirm(null)
            // The Clear button disappears with the list: keep keyboard focus on the section.
            window.setTimeout(() => heading.current?.focus(), 0)
          }}
          onClose={() => setConfirm(null)}
        />
      )}
      {confirm?.kind === 'use' && (
        <ConfirmDialog
          title={t('trail.replaceTitle')}
          message={t('trail.replaceMsg', { title: tr(confirm.trail.title) })}
          confirmLabel={t('trail.replaceConfirm')}
          danger={false}
          onConfirm={() => {
            copyTrail(confirm.trail)
            setConfirm(null)
          }}
          onClose={() => setConfirm(null)}
        />
      )}
    </div>
  )
}
