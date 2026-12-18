import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { LayoutDashboard, LogOut } from 'lucide-react'
import { dashboardPath, useAuth, useLogout } from '../auth'
import { authErrorKey } from '../auth/errors'
import { useI18n, usePageTitle } from '../i18n'
import { useStore } from '../store'
import LanguageSwitcher from '../components/LanguageSwitcher'
import { TextField, btnOutline, btnPrimary } from '../components/forms'

export default function AccountPage() {
  const { t, formatDateTime, displayName } = useI18n()
  usePageTitle(t('account.title'))
  const { user, changePassword } = useAuth()
  const logout = useLogout()
  const { notify } = useStore()
  const [cur, setCur] = useState('')
  const [pw, setPw] = useState('')
  const [conf, setConf] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (!user) return null

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    const res = await changePassword(cur, pw, conf)
    setBusy(false)
    if (!res.ok) {
      setError(res.error === 'badCredentials' ? t('account.wrongCurrent') : t(authErrorKey(res.error)))
      return
    }
    setCur('')
    setPw('')
    setConf('')
    notify(t('toast.passwordChanged'))
  }

  const row = 'flex flex-wrap justify-between gap-2 border-b border-line py-2 text-sm last:border-0'
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold">{t('account.title')}</h1>
      </header>

      <section aria-labelledby="prof-h" className="space-y-2 rounded-2xl border border-line bg-white p-4">
        <h2 id="prof-h" className="font-display text-xl font-bold">{t('account.profile')}</h2>
        <dl>
          <div className={row}><dt className="text-ink-soft">{t('auth.name')}</dt><dd className="font-semibold">{displayName(user)}</dd></div>
          <div className={row}><dt className="text-ink-soft">{t('auth.email')}</dt><dd dir="ltr" className="font-semibold">{user.email}</dd></div>
          <div className={row}><dt className="text-ink-soft">{t('account.role')}</dt><dd className="font-semibold">{t(`role.${user.role}`)}</dd></div>
          <div className={row}><dt className="text-ink-soft">{t('account.created')}</dt><dd>{formatDateTime(user.createdAt)}</dd></div>
        </dl>
        <div className="flex flex-wrap gap-2 pt-2">
          <Link to={dashboardPath(user.role)} className={btnPrimary}><LayoutDashboard size={18} aria-hidden="true" /> {t('dash.title')}</Link>
          <button type="button" className={btnOutline} onClick={logout}>
            <LogOut size={18} className="rtl:-scale-x-100" aria-hidden="true" /> {t('auth.logout')}
          </button>
        </div>
      </section>

      <section aria-labelledby="lang-h" className="space-y-3 rounded-2xl border border-line bg-white p-4">
        <h2 id="lang-h" className="font-display text-xl font-bold">{t('lang.label')}</h2>
        <LanguageSwitcher />
      </section>

      <section aria-labelledby="pw-h" className="rounded-2xl border border-line bg-white p-4">
        <h2 id="pw-h" className="mb-3 font-display text-xl font-bold">{t('account.changePassword')}</h2>
        <form onSubmit={submit} noValidate className="space-y-4">
          <TextField id="pw-cur" label={t('account.currentPassword')} type="password" ltrValue autoComplete="current-password" value={cur} onChange={setCur} maxLength={128} />
          <TextField id="pw-new" label={t('account.newPassword')} type="password" ltrValue autoComplete="new-password" value={pw} onChange={setPw} maxLength={128} hint={t('auth.password.hint')} />
          <TextField id="pw-conf" label={t('auth.confirm')} type="password" ltrValue autoComplete="new-password" value={conf} onChange={setConf} maxLength={128} />
          {error && <p role="alert" className="rounded-xl bg-terra-600/10 p-3 text-sm font-semibold text-terra-700">{error}</p>}
          <button type="submit" disabled={busy} className={btnPrimary}>{t('account.changePassword')}</button>
        </form>
        <p className="mt-3 text-xs text-ink-soft">{t('auth.honesty')}</p>
      </section>
    </div>
  )
}
