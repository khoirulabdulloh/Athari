import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Compass, Home, ShoppingBag, Sprout, Ticket } from 'lucide-react'
import { useStore } from '../store'
import BagDrawer from './BagDrawer'
import Toasts from './Toast'

const nav = [
  { to: '/', label: 'Discover', icon: Home, end: true },
  { to: '/trail', label: 'Trail', icon: Compass, end: false },
  { to: '/pass', label: 'My Pass', icon: Ticket, end: false },
  { to: '/onboarding', label: 'Join', icon: Sprout, end: false },
]

export default function Layout() {
  const { saved, bagCount, openBag, closeBag } = useStore()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    closeBag()
  }, [pathname, closeBag])

  const bagButton = (
    <button
      type="button"
      onClick={openBag}
      aria-label={`Order bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
      className="relative flex size-11 items-center justify-center rounded-xl text-white hover:bg-white/15"
    >
      <ShoppingBag size={22} aria-hidden="true" />
      {bagCount > 0 && (
        <span aria-hidden="true" className="absolute right-0 top-0 min-w-5 rounded-full bg-terra-600 px-1 text-center text-[11px] font-bold leading-5 text-white">
          {bagCount}
        </span>
      )}
    </button>
  )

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
      <header className="no-print sticky top-0 z-30 bg-palm-700 text-white shadow">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex min-h-11 items-center gap-2 font-display text-xl font-bold">
            <span className="grid size-8 place-items-center rounded-lg bg-sand-200 text-palm-800" aria-hidden="true">
              أ
            </span>
            Athari
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {nav.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `relative flex min-h-11 items-center rounded-xl px-4 text-sm font-semibold hover:bg-white/15 ${isActive ? 'bg-white/20' : ''}`
                }
              >
                {label}
                {to === '/pass' && saved.length > 0 && (
                  <span className="ml-2 rounded-full bg-sand-200 px-1.5 text-xs font-bold text-palm-800" aria-label={`${saved.length} saved`}>
                    {saved.length}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
          {bagButton}
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-5 outline-none md:pb-12">
        <Outlet />
      </main>

      <footer className="no-print hidden border-t border-sand-200 py-6 text-center text-[13px] text-ink md:block">
        Athari is a hackathon prototype. All makers, prices and routes are fictional sample data.
      </footer>

      <nav aria-label="Main" className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-sand-200 bg-paper pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `relative flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold ${isActive ? 'text-palm-700' : 'text-ink-soft'}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`relative rounded-full px-4 py-1 ${isActive ? 'bg-palm-100' : ''}`}>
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
