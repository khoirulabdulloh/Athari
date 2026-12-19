import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink, ShoppingBag } from 'lucide-react'
import { canViewMaker, useMakers } from '../data/repository'
import { useAuth } from '../auth'
import { useI18n, usePageTitle } from '../i18n'
import MakerAvatar from '../components/MakerAvatar'
import { makerMapLink } from '../components/MakerLocation'
import NotFound from './NotFound'

/** Public menu of a maker (products with prices) or of an unclaimed café (text-only sample menu, clearly labelled). */
export default function MenuPage() {
  const { id } = useParams()
  const { all } = useMakers()
  const { user } = useAuth()
  const { t, tr, formatPrice } = useI18n()
  const found = all.find((m) => m.id === id)
  const maker = canViewMaker(user, found) ? found : undefined
  usePageTitle(maker ? `${t('maker.viewMenu')}: ${tr(maker.name)}` : t('maker.notFound.title'))

  if (!maker) return <NotFound title={t('maker.notFound.title')} text={t('maker.notFound.text')} />

  const unclaimed = maker.listing === 'unclaimed'
  const sections = Array.isArray(maker.menu) ? maker.menu : []
  const googleLink = makerMapLink(maker)

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link to={`/maker/${maker.id}`} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-palm-700">
        <ArrowLeft size={16} className="rtl:-scale-x-100" aria-hidden="true" /> {t('menu.back')}
      </Link>

      <header className="flex items-center gap-3">
        <MakerAvatar maker={maker} className="size-14 text-2xl" />
        <div className="min-w-0">
          <h1 className="break-words font-display text-3xl font-bold leading-tight">{tr(maker.name)}</h1>
          <p className="text-sm text-ink-soft">{t('maker.viewMenu')}</p>
        </div>
      </header>

      {(maker.menuSample || (unclaimed && sections.length > 0)) && (
        <div role="note" className="rounded-2xl border-2 border-sand-300 bg-sand-100 p-4 text-sm">
          <p className="font-bold">{t('menu.sampleTitle')}</p>
          <p className="mt-1">{t('menu.sampleText', { name: tr(maker.name) })}</p>
        </div>
      )}

      {unclaimed ? (
        sections.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-ctrl p-5 text-sm text-ink-soft">{t('menu.empty')}</p>
        ) : (
          sections.map((s, i) => (
            <section key={i} aria-labelledby={`menu-s-${i}`} className="space-y-2">
              <h2 id={`menu-s-${i}`} className="font-display text-2xl font-bold">{tr(s.title)}</h2>
              <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
                {s.items.map((it, j) => (
                  <li key={j} className="p-4">
                    <h3 className="break-words font-semibold">{tr(it.name)}</h3>
                    <p className="text-sm text-ink-soft">{tr(it.description)}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )
      ) : (
        <section aria-label={t('maker.products')} className="space-y-2">
          <h2 className="sr-only">{t('maker.products')}</h2>
          <p className="text-sm text-ink-soft">{t('menu.pricesNote')} {t('maker.productsNote')}</p>
          {maker.products.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-ctrl p-5 text-sm text-ink-soft">{t('menu.empty')}</p>
          ) : (
            <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
              {maker.products.map((p) => (
                <li key={p.id} className="flex justify-between gap-3 p-4">
                  <div>
                    <h3 className="break-words font-semibold">{tr(p.name)}</h3>
                    <p className="text-xs text-ink-soft">{tr(p.unit)}</p>
                    <p className="mt-1 text-sm text-ink-soft">{tr(p.description)}</p>
                  </div>
                  <p className="whitespace-nowrap font-bold text-palm-800">{formatPrice(p.priceAed)}</p>
                </li>
              ))}
            </ul>
          )}
          {maker.status === 'approved' && maker.products.length > 0 && (
            <Link to={`/maker/${maker.id}`} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-terra-600 px-4 text-sm font-semibold text-white hover:bg-terra-700">
              <ShoppingBag size={18} aria-hidden="true" /> {t('menu.order')}
            </Link>
          )}
        </section>
      )}

      {unclaimed && googleLink && (
        <a href={googleLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-palm-700 px-4 text-sm font-semibold text-palm-700 hover:bg-soft">
          <ExternalLink size={18} aria-hidden="true" /> {t('listing.viewGoogle')}
        </a>
      )}
    </div>
  )
}
