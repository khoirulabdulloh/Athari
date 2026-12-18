import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Bookmark, BookmarkCheck, BookOpenText, Globe2, Handshake, QrCode, Sprout, Truck } from 'lucide-react'
import { categoryLabel, makers } from '../data/makers'
import type { Category, Maker } from '../types'
import { useStore } from '../store'
import CategoryFilter from '../components/CategoryFilter'
import HeroScene from '../components/HeroScene'
import MakerArt from '../components/MakerArt'
import MakerCard from '../components/MakerCard'
import MakerCover from '../components/MakerCover'
import ScanOverlay from '../components/ScanOverlay'

const reasons = [
  { icon: BookOpenText, title: 'Provenance storytelling', text: 'Every product comes with the maker, the village and the story behind it, not just a listing.' },
  { icon: Handshake, title: 'No platform commission in this prototype', text: 'Orders go directly to the maker, so the aim is to keep value in the community.' },
  { icon: Truck, title: 'Cross-emirate re-orders', text: 'Visitors from Abu Dhabi, Dubai and Al Ain can re-order after the festival has packed up.' },
  { icon: Globe2, title: 'Built for remote makers', text: 'No app, no storefront setup. A printed QR code and a phone are enough to start.' },
]

const categoryCards: { id: Category; blurb: string; makerId: string }[] = [
  { id: 'honey-dates', blurb: 'Pure honey, premium dates and palm-grown products.', makerId: 'sidr-honey-liwa' },
  { id: 'handicrafts', blurb: 'Traditional crafts, weaving and heritage-made pieces.', makerId: 'sadu-weaving-madinat-zayed' },
  { id: 'heritage-food', blurb: 'Al Dhafra\u2019s traditional recipes and local specialties.', makerId: 'regag-bread-sila' },
]

function TrendingCard({ maker, featured }: { maker: Maker; featured: boolean }) {
  const { isSaved, toggleSaved } = useStore()
  const saved = isSaved(maker.id)
  return (
    <li className="relative w-[72%] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-white shadow-sm sm:w-[44%] md:w-auto">
      <Link to={`/maker/${maker.id}`} className="block focus-visible:outline-offset-[-3px]">
        <MakerCover maker={maker} seed={`trend-${maker.id}`} showInitial={false} className="h-36" />
        <div className="relative px-4 pb-4 pt-8">
          <span className="absolute -top-7 left-4 grid size-14 place-items-center rounded-full border-4 border-white bg-palm-700 font-display text-2xl font-bold text-white" aria-hidden="true">
            {maker.name.charAt(0)}
          </span>
          <h3 className="font-display text-lg font-bold leading-snug">{maker.name}</h3>
          <p className="text-[13px] text-ink-soft">
            {categoryLabel[maker.category]} · {maker.area}
          </p>
          <span className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-palm-700 underline underline-offset-4">
            View profile <ArrowRight size={16} aria-hidden="true" />
          </span>
        </div>
      </Link>
      {featured && (
        <span className="absolute left-3 top-3 rounded-full bg-terra-600 px-3 py-1 text-xs font-bold text-white">Featured</span>
      )}
      <button
        type="button"
        onClick={() => toggleSaved(maker.id)}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${maker.name} from My Pass` : `Save ${maker.name} to My Pass`}
        className="absolute right-2 top-2 grid size-11 place-items-center rounded-full bg-white/90 text-palm-700 shadow hover:bg-white"
      >
        {saved ? <BookmarkCheck size={20} aria-hidden="true" /> : <Bookmark size={20} aria-hidden="true" />}
      </button>
    </li>
  )
}

export default function Home() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [scanning, setScanning] = useState(false)
  const navigate = useNavigate()
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const goToGrid = () => document.getElementById('all-makers')?.scrollIntoView({ behavior: 'smooth' })

  function simulateScan() {
    if (scanning) return
    setScanning(true)
    timer.current = window.setTimeout(() => {
      const pick = makers[Math.floor(Math.random() * makers.length)]
      navigate(`/maker/${pick.id}?src=booth`)
    }, 1600)
  }

  const visible = filter === 'all' ? makers : makers.filter((m) => m.category === filter)

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl bg-ivory md:grid md:min-h-[300px] md:grid-cols-[1fr_1.2fr]">
        <div className="relative z-10 flex flex-col justify-center px-1 py-6 md:py-10 md:pr-0">
          <h1 className="font-display text-4xl font-bold leading-tight text-palm-700 md:text-5xl">Discover the makers of Al Dhafra.</h1>
          <p className="mt-3 max-w-md text-base text-ink md:text-lg">
            Meet local talents, explore their crafts and keep their stories close.
          </p>
          <p className="mt-2 text-sm text-ink-soft">Athari (أثري): turning seasonal visitors into year-round local support.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={goToGrid}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-palm-700 px-6 text-base font-semibold text-white shadow-sm hover:bg-palm-800"
            >
              Explore Makers
            </button>
            <button
              type="button"
              onClick={simulateScan}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-palm-700 bg-white px-6 text-base font-semibold text-palm-700 hover:bg-soft"
            >
              <QrCode size={18} aria-hidden="true" /> Scan Booth QR
              <span className="rounded-full bg-sand-100 px-2 py-0.5 text-xs font-medium text-ink">demo</span>
            </button>
          </div>
          <p className="mt-2 text-xs text-ink-soft">The scan is simulated: it opens a random sample maker, as if you scanned their booth.</p>
        </div>
        <div className="relative mt-4 h-52 overflow-hidden rounded-2xl md:mt-0 md:h-auto md:rounded-none md:rounded-r-3xl">
          <HeroScene />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ivory via-ivory/0 to-transparent md:bg-gradient-to-r md:from-ivory md:via-ivory/40 md:via-20% md:to-transparent md:to-45%" />
        </div>
      </section>

      <section aria-labelledby="trending-h" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="trending-h" className="font-display text-2xl font-bold md:text-3xl">Trending makers</h2>
              <span className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-ink">Demo selection</span>
            </div>
            <p className="text-sm text-ink-soft">Discover local stories and authentic craftsmanship.</p>
          </div>
          <button type="button" onClick={goToGrid} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-ink underline underline-offset-4">
            View all makers <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
        <ul className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {makers.slice(0, 4).map((m, i) => (
            <TrendingCard key={m.id} maker={m} featured={i === 0} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="cat-h" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="cat-h" className="font-display text-2xl font-bold md:text-3xl">Browse by category</h2>
          <p className="inline-flex items-center gap-2 rounded-xl bg-soft px-4 py-2 text-sm font-semibold text-palm-700">
            <QrCode size={18} aria-hidden="true" /> Scan · Save · Re-order
          </p>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {categoryCards.map((c) => {
            const m = makers.find((x) => x.id === c.makerId)
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => {
                    setFilter(c.id)
                    goToGrid()
                  }}
                  className="grid w-full grid-cols-[40%_1fr] overflow-hidden rounded-2xl border border-line bg-white text-left shadow-sm hover:shadow-md"
                >
                  {m && <MakerArt accent={m.accent} category={c.id} seed={`cat-${c.id}`} className="h-full min-h-32" />}
                  <span className="flex flex-col justify-between gap-2 p-4">
                    <span>
                      <span className="block font-display text-lg font-bold">{categoryLabel[c.id]}</span>
                      <span className="mt-1 block text-[13px] text-ink-soft">{c.blurb}</span>
                    </span>
                    <ArrowRight size={20} className="text-palm-700" aria-hidden="true" />
                    <span className="sr-only">Show {categoryLabel[c.id]} makers</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <section id="all-makers" aria-labelledby="makers-h" className="scroll-mt-24 space-y-4">
        <div>
          <h2 id="makers-h" className="font-display text-2xl font-bold md:text-3xl">All makers</h2>
          <p className="text-sm text-ink-soft">Sample makers for the demo. Tap one to read the story, save it or re-order.</p>
        </div>
        <CategoryFilter value={filter} onChange={setFilter} />
        <p className="sr-only" role="status" aria-live="polite">
          Showing {visible.length} makers
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((m) => (
            <MakerCard key={m.id} maker={m} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="why-h" className="rounded-3xl bg-soft p-5 md:p-8">
        <h2 id="why-h" className="font-display text-2xl font-bold">Why not a delivery app?</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Food-delivery and marketplace apps are great for city restaurants and shops. Platforms of this kind usually have fee structures built for restaurants and larger vendors, so small,
          remote makers with low volumes and long distances can find them hard to join. Athari is built for that gap, not as a replacement.
        </p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-line bg-white p-4">
              <span className="mb-2 grid size-10 place-items-center rounded-xl bg-soft text-palm-800">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
        <Link to="/onboarding" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-terra-700 underline-offset-4 hover:underline">
          <Sprout size={18} aria-hidden="true" /> Are you a maker? Join Athari
        </Link>
      </section>

      {scanning && <ScanOverlay />}
    </div>
  )
}
