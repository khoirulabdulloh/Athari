import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Info, KeyRound, LogIn } from 'lucide-react'
import { dashboardPath, useAuth } from '../auth'
import { authErrorKey } from '../auth/errors'
import { demoAccounts } from '../auth/demoAccounts'
import { useI18n, usePageTitle } from '../i18n'
import { safeNext } from '../lib/validate'
import { useStore } from '../store'
import { TextField, btnOutline, btnPrimary } from '../components/forms'

export function DemoNotice() {
  const { t } = useI18n()
  return (
    <p role="note" className="flex gap-2 rounded-xl border-2 border-sand-300 bg-sand-100 p-3 text-sm font-semibold">
      <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> {t('auth.demoNotice')}
    </p>
  )
}

export default function LoginPage() {
  const { t, displayName } = useI18n()
  usePageTitle(t('auth.login'))
  const { user, ready, login } = useAuth()
  const { notify } = useStore()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const nextRaw = params.get('next')
  const next = nextRaw ? safeNext(nextRaw) : null
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [lockedUntil, setLockedUntil] = useState(0)
  const [now, setNow] = useState(Date.now())
  const [busy, setBusy] = useState(false)

  const remaining = Math.max(0, Math.ceil((lockedUntil - now) / 1000))
  useEffect(() => {
    if (lockedUntil <= Date.now()) return
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), 500)
    return () => window.clearInterval(id)
  }, [lockedUntil])

  if (ready && user) return <Navigate to={next ?? dashboardPath(user.role)} replace />

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (busy || remaining > 0) return
    setBusy(true)
    setError('')
    const res = await login(email, password)
    setBusy(false)
    if (res.ok) {
      notify(t('toast.loggedIn', { name: displayName(res.value) }))
      navigate(next ?? dashboardPath(res.value.role), { replace: true })
      return
    }
    if (res.error === 'locked') {
      setLockedUntil(Date.now() + (res.lockedSeconds ?? 30) * 1000)
      setNow(Date.now())
    }
    setError(t(authErrorKey(res.error), { s: res.lockedSeconds ?? 30 }))
    setPassword('')
  }

  const locked = remaining > 0
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold">{t('auth.login')}</h1>
        <p className="mt-1 text-ink-soft">{t('auth.login.lead')}</p>
      </header>
      <DemoNotice />

      <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-line bg-white p-4">
        <TextField id="login-email" label={t('auth.email')} type="email" inputMode="email" autoComplete="username" ltrValue value={email} onChange={setEmail} maxLength={120} />
        <TextField id="login-password" label={t('auth.password')} type="password" autoComplete="current-password" ltrValue value={password} onChange={setPassword} maxLength={128} />
        {(error || locked) && (
          <p role="alert" className="rounded-xl bg-terra-600/10 p-3 text-sm font-semibold text-terra-700">
            {locked ? t('auth.err.locked', { s: remaining }) : error}
          </p>
        )}
        <button type="submit" disabled={busy || locked || !ready} className={`${btnPrimary} w-full min-h-12`}>
          <LogIn size={18} className="rtl:-scale-x-100" aria-hidden="true" /> {t('auth.login')}
        </button>
        <p className="text-center text-sm">
          {t('auth.noAccount')}{' '}
          <Link to="/register" className="-my-3 inline-block py-3 font-semibold text-terra-700 underline">{t('auth.register')}</Link>
        </p>
      </form>

      <section aria-labelledby="demo-h" className="space-y-3 rounded-2xl bg-soft p-4">
        <h2 id="demo-h" className="flex items-center gap-2 font-display text-xl font-bold">
          <KeyRound size={20} aria-hidden="true" /> {t('auth.demo.title')}
        </h2>
        <p className="text-sm text-ink-soft">{t('auth.demo.lead')}</p>
        <ul className="space-y-2">
          {demoAccounts.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-3">
              <div className="min-w-0 text-sm">
                <p className="font-semibold">{t(`role.${a.role}`)}</p>
                <p dir="ltr" className="break-all text-ink-soft rtl:text-end">{a.email}</p>
                <p dir="ltr" className="font-mono text-xs rtl:text-end">{a.password}</p>
              </div>
              <button
                type="button"
                className={btnOutline}
                onClick={() => {
                  setEmail(a.email)
                  setPassword(a.password)
                  setError('')
                }}
              >
                {t('auth.demo.use')}
                <span className="sr-only"> {t(`role.${a.role}`)}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <p className="text-xs text-ink-soft">{t('auth.honesty')}</p>
    </div>
  )
}
