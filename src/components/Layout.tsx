import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Compass, Home, QrCode, ShoppingBag, Sprout, Store, Ticket } from 'lucide-react'
import { useStore } from '../store'
import { useI18n } from '../i18n'
import type { TKey } from '../i18n/en'
import { assetUrl } from '../config'
import BagDrawer from './BagDrawer'
import AccountMenu from './AccountMenu'
import LanguageSwitcher from './LanguageSwitcher'
import Toasts from './Toast'
import ScanHost, { useScanner } from './ScanHost'

const nav: { to: string; label: TKey; short: TKey; icon: typeof Home; end: boolean }[] = [
  { to: '/', label: 'nav.discover', short: 'nav.discover', icon: Home, end: true },
  { to: '/makers', label: 'nav.makers', short: 'nav.makers', icon: Store, end: false },
  { to: '/trail', label: 'nav.trail', short: 'nav.trail', icon: Compass, end: false },
  { to: '/pass', label: 'nav.pass', short: 'nav.pass', icon: Ticket, end: false },
  { to: '/onboarding', label: 'nav.join', short: 'nav.joinShort', icon: Sprout, end: false },
]

// Phone bottom bar: the scan button sits in the middle slot. "Join as a Maker" moves to the footer on phones.
const mobileNav = nav.filter((n) => n.to !== '/onboarding')
const SCAN_AT = 2

function Wordmark() {
  return (
    <span className="flex items-center gap-2.5" dir="ltr">
      <img src={assetUrl('logo-mark.png')} alt="" width={36} height={40} className="h-10 w-auto" />
      <span className="font-display text-2xl font-semibold leading-none text-palm-700">Athari</span>
      <span lang="ar" dir="rtl" className="hidden font-display text-xl leading-none text-palm-700 sm:inline">
        أثري
      </span>
    </span>
  )
}

export default function Layout() {
  return (
    <ScanHost>
      <Shell />
    </ScanHost>
  )
}

function Shell() {
  const { openScanner } = useScanner()
  const { saved, bagCount, openBag, closeBag } = useStore()
  const { t } = useI18n()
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
        className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-[80] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2"
      >
        {t('nav.skip')}
      </a>
      <header className="no-print sticky top-0 z-30 border-b border-line bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1 px-3 sm:gap-4 sm:px-4">
          <Link to="/" aria-label={t('nav.home')} className="flex min-h-11 items-center">
            <Wordmark />
          </Link>
          <nav aria-label={t('nav.main')} className="hidden items-center lg:flex">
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
                {t(label)}
                {to === '/pass' && saved.length > 0 && (
                  <span className="ms-2 rounded-full bg-palm-700 px-1.5 text-xs font-bold text-white" aria-label={t('nav.savedCount', { n: saved.length })}>
                    {saved.length}
                  </span>
                )}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={openScanner}
              className="ms-2 inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-palm-700 px-3 text-[15px] font-semibold text-palm-700 hover:bg-soft"
            >
              <QrCode size={18} aria-hidden="true" /> {t('nav.scan')}
            </button>
          </nav>
          <div className="flex items-center gap-0.5 sm:gap-2">
            <LanguageSwitcher />
            <AccountMenu />
            <button
              type="button"
              onClick={openBag}
              aria-label={t('bag.aria', { n: bagCount })}
              className="relative flex size-11 items-center justify-center rounded-xl text-ink hover:bg-soft"
            >
              <ShoppingBag size={24} aria-hidden="true" />
              {bagCount > 0 && (
                <span aria-hidden="true" className="absolute end-0 top-0 min-w-5 rounded-full bg-terra-600 px-1 text-center text-[11px] font-bold leading-5 text-white">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 pb-8 pt-5 outline-none lg:pb-12">
        <Outlet />
      </main>

      <footer className="no-print border-t border-line pb-24 pt-6 lg:pb-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 text-center text-[13px] text-ink">
          <div className="flex items-center justify-center gap-3">
            <img src={assetUrl('logo-mark.png')} alt="" width={28} height={31} className="h-8 w-auto shrink-0" />
            <p>{t('footer.proto')}</p>
          </div>
          <p className="text-ink-soft">{t('photo.note')}</p>
          <Link to="/onboarding" className="-my-3 inline-block py-3 font-semibold text-terra-700 underline-offset-4 hover:underline lg:hidden">
            {t('nav.join')}
          </Link>
        </div>
      </footer>

      <nav aria-label={t('nav.main')} className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory pb-[env(safe-area-inset-bottom)] lg:hidden">
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {[...mobileNav.slice(0, SCAN_AT), null, ...mobileNav.slice(SCAN_AT)].map((item) =>
            item === null ? (
              <li key="scan" className="flex justify-center">
                <button
                  type="button"
                  onClick={openScanner}
                  className="relative -mt-5 flex min-h-14 flex-col items-center justify-end gap-0.5 text-[11px] font-semibold leading-tight text-palm-700"
                >
                  <span className="grid size-14 place-items-center rounded-full bg-palm-700 text-white shadow-lg ring-4 ring-ivory">
                    <QrCode size={26} aria-hidden="true" />
                  </span>
                  <span>{t('nav.scanShort')}</span>
                </button>
              </li>
            ) : (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                aria-label={t(item.label)}
                className={({ isActive }) =>
                  `relative flex min-h-14 flex-col items-center justify-center gap-0.5 px-0.5 text-center text-[11px] font-semibold leading-tight ${isActive ? 'text-palm-700' : 'text-ink-soft'}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`relative rounded-full px-3.5 py-1 ${isActive ? 'bg-soft' : ''}`}>
                      <item.icon size={20} aria-hidden="true" />
                      {item.to === '/pass' && saved.length > 0 && (
                        <span className="absolute -end-0.5 -top-0.5 min-w-4 rounded-full bg-terra-600 px-1 text-center text-[10px] font-bold leading-4 text-white" aria-label={t('nav.savedCount', { n: saved.length })}>
                          {saved.length}
                        </span>
                      )}
                    </span>
                    <span aria-hidden="true">{t(item.short)}</span>
                  </>
                )}
              </NavLink>
            </li>
            ),
          )}
        </ul>
      </nav>

      <BagDrawer />
      <Toasts />
    </div>
  )
}
