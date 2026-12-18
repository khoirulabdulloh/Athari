import { Link } from 'react-router-dom'
import { ExternalLink, MapPin } from 'lucide-react'
import { outlets } from '../data/outlets'
import type { LocalOutlet } from '../data/outlets'
import { useI18n } from '../i18n'
import { btnPrimary } from './forms'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

function OutletCard({ outlet }: { outlet: LocalOutlet }) {
  const { t, tr } = useI18n()
  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4">
      <div>
        <h3 dir="ltr" className="font-display text-lg font-bold rtl:text-end">{outlet.name}</h3>
        <p className="mt-1 inline-flex items-center gap-1 text-sm text-ink-soft"><MapPin size={14} aria-hidden="true" /> {tr(outlet.area)}</p>
        <p className="mt-2 text-xs font-semibold text-ink-soft">{t('outlets.address')}</p>
        <p className="text-sm"><bdi dir="auto">{tr(outlet.address)}</bdi></p>
        {outlet.note && <p className="mt-1 text-xs text-ink-soft">{tr(outlet.note)}</p>}
      </div>
      <div className="flex flex-col gap-2">
        <a href={outlet.googleMapsUrl} {...ext} className={btnPrimary}>
          <ExternalLink size={18} aria-hidden="true" /> {t('outlets.view')}
        </a>
        <p className="text-xs text-ink-soft">{t('outlets.opens')}</p>
      </div>
      <Link to="/register?role=maker" className="inline-flex min-h-11 items-center text-sm font-semibold text-terra-700 underline">{t('outlets.own')}</Link>
    </li>
  )
}

/** Real outlets that are only linked to Google Maps. They are not Athari makers. */
export default function OutletsSection() {
  const { t } = useI18n()
  if (outlets.length === 0) return null
  return (
    <section aria-labelledby="outlets-h" className="space-y-3 border-t border-line pt-6">
      <h2 id="outlets-h" className="font-display text-2xl font-bold">{t('outlets.title')}</h2>
      <p className="max-w-2xl rounded-xl bg-soft p-3 text-sm">{t('outlets.disclaimer')}</p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {outlets.map((o) => (
          <OutletCard key={o.id} outlet={o} />
        ))}
      </ul>
    </section>
  )
}
