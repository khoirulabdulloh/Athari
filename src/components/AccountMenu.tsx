import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, LayoutDashboard, LogOut, User, UserRound } from 'lucide-react'
import { dashboardPath, useAuth, useLogout } from '../auth'
import { useI18n } from '../i18n'

// Header entry for accounts. Logged out: Login (and Register on wide screens). Logged in: a menu.
export default function AccountMenu() {
  const { user, ready } = useAuth()
  const logout = useLogout()
  const { t, displayName } = useI18n()
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!ready) return <span className="size-11" aria-hidden="true" />

  if (!user) {
    return (
      <div className="flex items-center gap-1">
        <Link to="/login" aria-label={t('auth.login')} className="flex size-11 items-center justify-center rounded-xl text-ink hover:bg-soft md:hidden">
          <UserRound size={24} aria-hidden="true" />
        </Link>
        <Link to="/login" className="hidden min-h-11 items-center rounded-xl px-3 text-[15px] font-semibold text-ink hover:bg-soft md:inline-flex">
          {t('auth.login')}
        </Link>
        <Link to="/register" className="hidden min-h-11 items-center rounded-xl bg-palm-700 px-4 text-[15px] font-semibold text-white hover:bg-palm-800 xl:inline-flex">
          {t('auth.register')}
        </Link>
      </div>
    )
  }

  const close = () => setOpen(false)
  const item = 'flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-start text-sm font-medium text-ink hover:bg-soft'
  return (
    <div ref={wrap} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="account-panel"
        aria-label={t('account.menu', { name: displayName(user) })}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-11 items-center gap-1.5 rounded-xl px-1 hover:bg-soft"
      >
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-palm-700 text-sm font-bold text-white">
          {displayName(user).charAt(0).toUpperCase()}
        </span>
        <ChevronDown size={16} className="hidden sm:block" aria-hidden="true" />
      </button>
      {open && (
        <div id="account-panel" className="absolute end-0 top-full z-40 mt-1 w-64 rounded-2xl border border-line bg-white p-2 shadow-lg">
          <div className="border-b border-line px-3 pb-2 pt-1">
            <p className="truncate font-semibold">{displayName(user)}</p>
            <p dir="ltr" className="truncate text-xs text-ink-soft rtl:text-end">{user.email}</p>
            <span className="mt-1 inline-block rounded-full bg-soft px-2.5 py-0.5 text-xs font-semibold text-palm-800">{t(`role.${user.role}`)}</span>
          </div>
          <Link to="/account" onClick={close} className={item}>
            <User size={16} aria-hidden="true" /> {t('account.title')}
          </Link>
          <Link to={dashboardPath(user.role)} onClick={close} className={item}>
            <LayoutDashboard size={16} aria-hidden="true" /> {t('dash.title')}
          </Link>
          <button
            type="button"
            onClick={() => {
              close()
              logout()
            }}
            className={item}
          >
            <LogOut size={16} className="rtl:-scale-x-100" aria-hidden="true" /> {t('auth.logout')}
          </button>
        </div>
      )}
    </div>
  )
}
