import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SearchX, X } from 'lucide-react'
import { categories } from '../data/makers'
import { useMakers } from '../data/repository'
import type { Category, LocalizedText, Maker } from '../types'
import { useI18n, usePageTitle } from '../i18n'
import CategoryFilter from '../components/CategoryFilter'
import { ratingStats, useReviews } from '../data/reviews'
import OutletsSection from '../components/Outlets'
import MakerCard from '../components/MakerCard'

type Sort = 'az' | 'area' | 'top'

const both = (x: LocalizedText) => `${x.en} ${x.ar}`.toLowerCase()

// Searchable text covers both languages, so an English query also finds a maker while the interface is in Arabic.
function haystack(m: Maker): string {
  return [m.name, m.owner, m.area, m.tagline, ...m.products.map((p) => p.name)].map(both).join(' ')
}

const isCategory = (v: string | null): v is Category => categories.some((c) => c.id === v)

export default function MakersPage() {
  const { t, tr, lang } = useI18n()
  const { approved: makers } = useMakers()
  usePageTitle(t('title.makers'))
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('az')
  const reviews = useReviews()

  const rawCategory = params.get('category')
  const category: Category | 'all' = isCategory(rawCategory) ? rawCategory : 'all'

  function setCategory(next: Category | 'all') {
    setParams(next === 'all' ? {} : { category: next }, { replace: true })
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = makers.filter((m) => (category === 'all' || m.category === category) && (q === '' || haystack(m).includes(q)))
    if (sort === 'top') {
      const st = new Map(list.map((m) => [m.id, ratingStats(reviews, m.id)]))
      return [...list].sort((a, b) => (st.get(b.id)?.average ?? 0) - (st.get(a.id)?.average ?? 0) || (st.get(b.id)?.count ?? 0) - (st.get(a.id)?.count ?? 0) || tr(a.name).localeCompare(tr(b.name), lang))
    }
    const key = (m: Maker) => (sort === 'az' ? tr(m.name) : tr(m.area))
    return [...list].sort((a, b) => key(a).localeCompare(key(b), lang) || tr(a.name).localeCompare(tr(b.name), lang))
  }, [makers, query, category, sort, lang, reviews, tr])

  const filtered = query.trim() !== '' || category !== 'all'
  function clearAll() {
    setQuery('')
    setCategory('all')
  }

  const field = 'min-h-11 w-full rounded-xl border border-ctrl bg-white px-3 text-base focus:border-palm-700'

  return (
    <div className="space-y-5">
      <header>
        <h1 className="font-display text-3xl font-bold">{t('makers.title')}</h1>
        <p className="mt-1 max-w-2xl text-ink-soft">{t('makers.lead')}</p>
      </header>

      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="maker-search" className="mb-1 block text-sm font-semibold">{t('makers.search.label')}</label>
          <div className="relative">
            <Search size={18} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
            <input
              id="maker-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('makers.search.placeholder')}
              autoComplete="off"
              className={`${field} ps-10 pe-11`}
            />
            {query !== '' && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('makers.search.clear')}
                className="absolute end-0 top-0 grid size-11 place-items-center rounded-xl text-ink-soft hover:text-ink"
              >
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <div className="md:w-56">
          <label htmlFor="maker-sort" className="mb-1 block text-sm font-semibold">{t('makers.sort.label')}</label>
          <select id="maker-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={field}>
            <option value="az">{t('makers.sort.az')}</option>
            <option value="area">{t('makers.sort.area')}</option>
            <option value="top">{t('makers.sort.top')}</option>
          </select>
        </div>
      </div>

      <CategoryFilter value={category} onChange={setCategory} />

      <p role="status" aria-live="polite" className="text-sm font-medium text-ink-soft">
        {visible.length === 0 ? t('makers.none') : t('makers.count', { n: visible.length, total: makers.length })}
      </p>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ctrl p-8 text-center">
          <SearchX className="mx-auto mb-2 text-terra-600" size={32} aria-hidden="true" />
          <p className="font-semibold">{t('makers.empty.title')}</p>
          <p className="text-sm text-ink-soft">{t('makers.empty.text')}</p>
          {filtered && (
            <button type="button" onClick={clearAll} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-palm-700 px-5 font-semibold text-white hover:bg-palm-800">
              {t('makers.empty.clear')}
            </button>
          )}
        </div>
      ) : (
        <ul className="grid gap-4 pt-1 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((m) => (
            <MakerCard key={m.id} maker={m} />
          ))}
        </ul>
      )}

      <OutletsSection />
    </div>
  )
}
