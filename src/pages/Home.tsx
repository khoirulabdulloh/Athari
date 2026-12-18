import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Compass, QrCode, Sprout, Globe2, Handshake, Truck, BookOpenText } from 'lucide-react'
import { makers } from '../data/makers'
import type { Category } from '../types'
import CategoryFilter from '../components/CategoryFilter'
import MakerCard from '../components/MakerCard'
import ScanOverlay from '../components/ScanOverlay'

const reasons = [
  { icon: BookOpenText, title: 'Provenance storytelling', text: 'Every product comes with the maker, the village and the story behind it, not just a listing.' },
  { icon: Handshake, title: 'No platform commission in this prototype', text: 'Orders go directly to the maker, so the aim is to keep value in the community.' },
  { icon: Truck, title: 'Cross-emirate re-orders', text: 'Visitors from Abu Dhabi, Dubai and Al Ain can re-order after the festival has packed up.' },
  { icon: Globe2, title: 'Built for remote makers', text: 'No app, no storefront setup. A printed QR code and a phone are enough to start.' },
]

export default function Home() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [scanning, setScanning] = useState(false)
  const navigate = useNavigate()
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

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
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-palm-700 via-palm-800 to-palm-800 px-5 py-8 text-white md:px-10 md:py-14">
        <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full bg-sand-300/25" />
        <div aria-hidden="true" className="absolute -bottom-24 right-10 size-72 rounded-full bg-terra-500/30" />
        <div className="relative max-w-2xl">
          <p className="mb-2 text-sm font-semibold text-sand-200">Al Dhafra, Abu Dhabi | Tatweer Hackathon prototype</p>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl">
            Athari <span lang="ar" dir="rtl">أثري</span>
          </h1>
          <p className="mt-3 text-lg font-medium text-sand-100 md:text-xl">
            Turning seasonal visitors into year-round local support for Al Dhafra MSMEs.
          </p>
          <p className="mt-3 text-sm text-sand-100/90 md:text-base">
            Hundreds of thousands come to Liwa each festival season, then the value leaves with the crowd. Scan a maker&apos;s
            booth QR, keep their story in your pass, and re-order or visit them long after the festival ends.
          </p>
          <ol className="mt-5 grid gap-2 text-sm sm:grid-cols-3">
            {['Scan at booth', 'Save to My Pass', 'Re-order after the festival'].map((s, i) => (
              <li key={s} className="flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 font-medium">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sand-200 text-xs font-bold text-palm-800" aria-hidden="true">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={simulateScan}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-terra-600 px-5 font-semibold text-white shadow hover:bg-terra-700 focus-visible:outline-white"
            >
              <QrCode size={20} aria-hidden="true" /> Simulate Booth QR Scan
            </button>
            <Link
              to="/trail"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/60 px-5 font-semibold hover:bg-white/15 focus-visible:outline-white"
            >
              <Compass size={20} aria-hidden="true" /> Explore Al Dhafra Trail
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="makers-h" className="space-y-4">
        <div>
          <h2 id="makers-h" className="font-display text-2xl font-bold">Meet the makers</h2>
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

      <section aria-labelledby="why-h" className="rounded-3xl bg-sand-100 p-5 md:p-8">
        <h2 id="why-h" className="font-display text-2xl font-bold">Why not Talabat?</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Delivery apps are great for city restaurants. Their fee structures are built for restaurants and larger vendors, so small,
          remote makers with low volumes and long distances can find them hard to join. Athari is built for that gap, not as a replacement.
        </p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl bg-white p-4">
              <span className="mb-2 grid size-10 place-items-center rounded-xl bg-palm-100 text-palm-800">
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
