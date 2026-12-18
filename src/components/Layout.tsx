import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Compass, Home, ShoppingBag, Sprout, Ticket } from 'lucide-react'
import { useStore } from '../store'
import { assetUrl } from '../config'
import BagDrawer from './BagDrawer'
import Toasts from './Toast'

const nav = [
  { to: '/', label: 'Discover', icon: Home, end: true },
  { to: '/trail', label: 'Trail', icon: Compass, end: false },
  { to: '/pass', label: 'My Pass', icon: Ticket, end: false },
  { to: '/onboarding', label: 'Join as a Maker', icon: Sprout, end: false },
]

function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <img src={assetUrl('logo-mark.png')} alt="" width={36} height={40} className="h-10 w-auto" />
      <span className="font-display text-2xl font-semibold leading-none text-palm-700">Athari</span>
      <span lang="ar" dir="rtl" className="font-display text-xl leading-none text-palm-700">
        أثري
      </span>
    </span>
  )
}

export default function Layout() {
  const { saved, bagCount, openBag, closeBag } = useStore()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    closeBag()
  }, [pathname, closeBag])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[80] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="no-print sticky top-0 z-30 border-b border-line bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" aria-label="Athari, home" className="flex min-h-11 items-center">
            <Wordmark />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
            {nav.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex min-h-11 items-center border-b-2 px-3 text-[15px] font-semibold hover:text-palm-700 ${
                    isActive ? 'border-terra-600 text-palm-700' : 'border-transparent text-ink'
                  }`
                }
              >
                {label}
                {to === '/pass' && saved.length > 0 && (
                  <span className="ml-2 rounded-full bg-palm-700 px-1.5 text-xs font-bold text-white" aria-label={`${saved.length} saved`}>
                    {saved.length}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            onClick={openBag}
            aria-label={`Order bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
            className="relative flex size-11 items-center justify-center rounded-xl text-ink hover:bg-soft"
          >
            <ShoppingBag size={24} aria-hidden="true" />
            {bagCount > 0 && (
              <span aria-hidden="true" className="absolute right-0 top-0 min-w-5 rounded-full bg-terra-600 px-1 text-center text-[11px] font-bold leading-5 text-white">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-5 outline-none md:pb-12">
        <Outlet />
      </main>

      <footer className="no-print hidden border-t border-line py-6 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 text-[13px] text-ink">
          <img src={assetUrl('logo-mark.png')} alt="" width={28} height={31} className="h-8 w-auto" />
          <p>Athari is a hackathon prototype. All makers, prices and routes are fictional sample data.</p>
        </div>
      </footer>

      <nav aria-label="Main" className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `relative flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-center text-[11px] font-semibold leading-tight ${isActive ? 'text-palm-700' : 'text-ink-soft'}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`relative rounded-full px-4 py-1 ${isActive ? 'bg-soft' : ''}`}>
                      <Icon size={20} aria-hidden="true" />
                      {to === '/pass' && saved.length > 0 && (
                        <span className="absolute -right-0.5 -top-0.5 min-w-4 rounded-full bg-terra-600 px-1 text-center text-[10px] font-bold leading-4 text-white" aria-label={`${saved.length} saved`}>
                          {saved.length}
                        </span>
                      )}
                    </span>
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <BagDrawer />
      <Toasts />
    </div>
  )
}
