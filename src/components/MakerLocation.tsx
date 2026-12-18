import { useState } from 'react'
import { ExternalLink, MapPin, Navigation } from 'lucide-react'
import { mapsDirectionsUrl, mapsEmbedUrl, mapsSearchUrl, safeGoogleMapsUrl } from '../lib/maps'
import { useI18n } from '../i18n'
import type { Maker } from '../types'
import { btnOutline, btnPrimary } from './forms'

/** Google Maps link for a maker: the validated listing link when set, otherwise a search on the coordinates. */
export function makerMapLink(m: Maker): string | null {
  const listing = m.googleMapsUrl ? safeGoogleMapsUrl(m.googleMapsUrl) : null
  if (listing) return listing
  return m.location ? mapsSearchUrl(m.location) : null
}

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

/** Location card. Nothing from Google loads until the visitor presses "Show map". */
export function LocationCard({ maker, isOwner }: { maker: Maker; isOwner: boolean }) {
  const { t, tr } = useI18n()
  const [show, setShow] = useState(false)
  const loc = maker.location
  const link = makerMapLink(maker)
  if (!loc && !link) {
    if (!isOwner) return null
    return (
      <section aria-labelledby="loc-h" className="rounded-3xl border border-dashed border-ctrl bg-white p-5">
        <h2 id="loc-h" className="font-display text-2xl font-bold">{t('map.title')}</h2>
        <p className="mt-1 text-sm text-ink-soft">{t('map.noneOwner')}</p>
      </section>
    )
  }
  return (
    <section aria-labelledby="loc-h" className="space-y-3 rounded-3xl border border-line bg-white p-5 md:p-8">
      <h2 id="loc-h" className="font-display text-2xl font-bold">{t('map.title')}</h2>
      <p className="flex items-start gap-2">
        <MapPin size={18} className="mt-0.5 shrink-0 text-terra-600" aria-hidden="true" />
        <span>{loc && tr(loc.address) ? tr(loc.address) : tr(maker.area)}</span>
      </p>
      {loc?.approximate && <p className="text-sm text-ink-soft">{t('map.approx')}</p>}
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {link && (
          <a href={link} {...ext} className={btnPrimary}>
            <ExternalLink size={18} aria-hidden="true" /> {t('map.open')}
          </a>
        )}
        {loc && (
          <a href={mapsDirectionsUrl(loc)} {...ext} className={btnOutline}>
            <Navigation size={18} aria-hidden="true" /> {t('map.directions')}
          </a>
        )}
        {loc && (
          <button type="button" className={btnOutline} aria-expanded={show} onClick={() => setShow((v) => !v)}>
            {show ? t('map.hide') : t('map.show')}
          </button>
        )}
      </div>
      {loc && !show && <p className="text-xs text-ink-soft">{t('map.privacy')}</p>}
      {loc && show && (
        <div className="space-y-2">
          <div className="overflow-hidden rounded-2xl border border-line bg-soft" style={{ aspectRatio: '16 / 10' }}>
            <iframe
              title={t('map.iframeTitle', { name: tr(maker.name) })}
              src={mapsEmbedUrl(loc)}
              loading="lazy"
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin allow-popups"
              className="size-full border-0"
            />
          </div>
          <a href={link ?? mapsSearchUrl(loc)} {...ext} className="inline-flex min-h-11 items-center text-sm font-semibold text-terra-700 underline">
            {t('map.fallback')}
          </a>
        </div>
      )}
    </section>
  )
}
