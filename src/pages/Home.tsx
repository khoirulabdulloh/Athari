import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Bookmark, BookmarkCheck, BookOpenText, Globe2, Handshake, QrCode, Sprout, Truck } from 'lucide-react'
import { categories, getCategory, seedMakers } from '../data/makers'
import { useMakers } from '../data/repository'
import { assetUrl } from '../config'
import type { Maker } from '../types'
import { useStore } from '../store'
import { useI18n, usePageTitle } from '../i18n'
import HeroScene from '../components/HeroScene'
import { RatingSummary } from '../components/Reviews'
import MakerArt from '../components/MakerArt'
import MakerAvatar from '../components/MakerAvatar'
import MakerCover from '../components/MakerCover'
import ScanOverlay from '../components/ScanOverlay'
import ScannerDialog from '../components/ScannerDialog'

const reasons = [
  { icon: BookOpenText, key: 'why.r1' },
  { icon: Handshake, key: 'why.r2' },
  { icon: Truck, key: 'why.r3' },
  { icon: Globe2, key: 'why.r4' },
] as const

// Illustrative AI-generated category photo; falls back to the SVG illustration if it fails to load.
function CategoryImage({ id, fallback }: { id: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <>{fallback}</>
  return (
    <img
      src={assetUrl(`images/categories/${id}.jpg`)}
      alt=""
      aria-hidden="true"
      width={720}
      height={720}
      loading="lazy"
      decoding="async"
      className="h-28 w-full object-cover object-[50%_55%] md:h-36"
      onError={() => setFailed(true)}
    />
  )
}

// Which sample maker lends its illustration to each category card.
const categoryArt = { 'honey-dates': 'sidr-honey-liwa', handicrafts: 'sadu-weaving-madinat-zayed', 'heritage-food': 'regag-bread-sila', cafes: 'rouie-madinat-zayed' } as const

function TrendingCard({ maker, featured }: { maker: Maker; featured: boolean }) {
  const { isSaved, toggleSaved } = useStore()
  const { t, tr } = useI18n()
  const saved = isSaved(maker.id)
  return (
    <li className="relative w-[72%] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-white shadow-sm sm:w-[44%] md:w-auto">
      <Link to={`/maker/${maker.id}`} className="block focus-visible:outline-offset-[-3px]">
        <MakerCover maker={maker} seed={`trend-${maker.id}`} showInitial={false} className="h-36" />
        <div className="relative px-4 pb-4 pt-8">
          <MakerAvatar maker={maker} className="absolute -top-7 start-4 size-14 text-2xl" />
          <h3 className="font-display text-lg font-bold leading-snug">{tr(maker.name)}</h3>
          <p className="text-[13px] text-ink-soft">
            {tr(getCategory(maker.category).label)} · {tr(maker.area)}
          </p>
          <div className="mt-1"><RatingSummary makerId={maker.id} /></div>
          <span className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-palm-700 underline underline-offset-4">
            {t('trending.viewProfile')} <ArrowRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
          </span>
        </div>
      </Link>
      {featured && (
        <span className="absolute start-3 top-3 rounded-full bg-terra-600 px-3 py-1 text-xs font-bold text-white">{t('trending.featured')}</span>
      )}
      <button
        type="button"
        onClick={() => toggleSaved(maker.id)}
        aria-pressed={saved}
        aria-label={t(saved ? 'save.remove' : 'save.add', { name: tr(maker.name) })}
        className="absolute end-2 top-2 grid size-11 place-items-center rounded-full bg-white/90 text-palm-700 shadow hover:bg-white"
      >
        {saved ? <BookmarkCheck size={20} aria-hidden="true" /> : <Bookmark size={20} aria-hidden="true" />}
      </button>
    </li>
  )
}

export default function Home() {
  usePageTitle()
  const { t, tr } = useI18n()
  const { approved } = useMakers()
  // Unclaimed listings are real places without an Athari owner: never featured or picked for the demo scan.
  const makers = approved.filter((m) => m.listing !== 'unclaimed')
  const [scanning, setScanning] = useState(false)
  const [scannerOpen, setScannerOpen] = useState(false)
  const knownIds = useMemo(() => new Set(makers.map((m) => m.id)), [makers])
  const navigate = useNavigate()
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function simulateScan() {
    if (scanning) return
    setScanning(true)
    timer.current = window.setTimeout(() => {
      const pick = makers[Math.floor(Math.random() * makers.length)]
      if (pick) navigate(`/maker/${pick.id}?src=booth`)
    }, 1600)
  }

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl bg-ivory md:grid md:min-h-[300px] md:grid-cols-[1fr_1.2fr]">
        <div className="relative z-10 flex flex-col justify-center px-1 py-6 md:py-10 md:pe-0">
          <h1 className="font-display text-4xl font-bold leading-tight text-palm-700 md:text-5xl">{t('hero.title')}</h1>
          <p className="mt-3 max-w-md text-base text-ink md:text-lg">{t('hero.lead')}</p>
          <p className="mt-2 text-sm text-ink-soft">{t('hero.tagline')}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/makers"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-palm-700 px-6 text-base font-semibold text-white shadow-sm hover:bg-palm-800"
            >
              {t('hero.explore')}
            </Link>
            <button
              type="button"
              onClick={() => setScannerOpen(true)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-palm-700 bg-white px-6 text-base font-semibold text-palm-700 hover:bg-soft"
            >
              <QrCode size={18} aria-hidden="true" /> {t('hero.scan')}
            </button>
          </div>
          <p className="mt-2 text-xs text-ink-soft">{t('hero.scanNote')}</p>
        </div>
        <div className="relative mt-4 h-52 overflow-hidden rounded-2xl md:mt-0 md:h-auto md:rounded-none md:rounded-e-3xl">
          <HeroScene />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ivory via-ivory/0 to-transparent md:bg-gradient-to-r md:from-ivory md:via-ivory/40 md:via-20% md:to-transparent md:to-45% md:rtl:bg-gradient-to-l" />
        </div>
      </section>

      <section aria-labelledby="trending-h" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="trending-h" className="font-display text-2xl font-bold md:text-3xl">{t('trending.title')}</h2>
              <span className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-ink">{t('trending.demo')}</span>
            </div>
            <p className="text-sm text-ink-soft">{t('trending.lead')}</p>
          </div>
          <Link to="/makers" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-ink underline underline-offset-4">
            {t('trending.viewAll')} <ArrowRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </div>
        <ul className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {makers.slice(0, 4).map((m, i) => (
            <TrendingCard key={m.id} maker={m} featured={i === 0} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="cat-h" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="cat-h" className="font-display text-2xl font-bold md:text-3xl">{t('cat.title')}</h2>
          <p className="inline-flex items-center gap-2 rounded-xl bg-soft px-4 py-2 text-sm font-semibold text-palm-700">
            <QrCode size={18} aria-hidden="true" /> {t('cat.strip')}
          </p>
        </div>
        <ul className="relative -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {categories.filter((c): c is typeof c & { id: keyof typeof categoryArt } => c.id in categoryArt).map((c) => {
            const m = seedMakers.find((x) => x.id === categoryArt[c.id])
            return (
              <li key={c.id} className="w-[62%] shrink-0 snap-start sm:w-[36%] md:w-auto">
                <Link
                  to={`/makers?category=${c.id}`}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white text-start shadow-sm hover:shadow-md"
                >
                  <CategoryImage id={c.id} fallback={m && <MakerArt accent={m.accent} category={c.id} seed={`cat-${c.id}`} className="h-28 w-full" />} />
                  <span className="flex flex-1 flex-col justify-between gap-2 p-4">
                    <span>
                      <span className="block font-display text-lg font-bold leading-snug">{tr(c.label)}</span>
                      <span className="mt-1 block text-[13px] text-ink-soft">{tr(c.blurb)}</span>
                    </span>
                    <ArrowRight size={20} className="text-palm-700 rtl:-scale-x-100" aria-hidden="true" />
                    <span className="sr-only">{t('cat.show', { name: tr(c.label) })}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="why-h" className="rounded-3xl bg-soft p-5 md:p-8">
        <h2 id="why-h" className="font-display text-2xl font-bold">{t('why.title')}</h2>
        <p className="mt-1 text-sm text-ink-soft">{t('why.lead')}</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, key }) => (
            <li key={key} className="rounded-2xl border border-line bg-white p-4">
              <span className="mb-2 grid size-10 place-items-center rounded-xl bg-soft text-palm-800">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="font-semibold">{t(`${key}.title`)}</h3>
              <p className="mt-1 text-sm text-ink-soft">{t(`${key}.text`)}</p>
            </li>
          ))}
        </ul>
        <Link to="/onboarding" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-terra-700 underline-offset-4 hover:underline">
          <Sprout size={18} aria-hidden="true" /> {t('why.join')}
        </Link>
      </section>

      {scanning && <ScanOverlay />}
      {scannerOpen && (
        <ScannerDialog
          knownIds={knownIds}
          onClose={() => setScannerOpen(false)}
          onDemo={() => {
            setScannerOpen(false)
            simulateScan()
          }}
        />
      )}
    </div>
  )
}
