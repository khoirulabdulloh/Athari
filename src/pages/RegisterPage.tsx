import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Sprout, UserPlus, ShoppingBasket } from 'lucide-react'
import { dashboardPath, useAuth } from '../auth'
import { authErrorKey } from '../auth/errors'
import type { AuthError } from '../auth/types'
import { categories } from '../data/makers'
import { useI18n, usePageTitle } from '../i18n'
import { LIMITS, clean, isValidEmail, isValidPhone, normaliseEmail, safeNext } from '../lib/validate'
import { useStore } from '../store'
import type { Category } from '../types'
import { SelectField, TextField, btnPrimary } from '../components/forms'
import { DemoNotice } from './LoginPage'

type Role = 'customer' | 'maker'

export default function RegisterPage() {
  const { t, tr } = useI18n()
  usePageTitle(t('auth.register'))
  const { user, ready, register } = useAuth()
  const { notify } = useStore()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next') ? safeNext(params.get('next')) : null
  const [role, setRole] = useState<Role>(params.get('role') === 'maker' ? 'maker' : 'customer')
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '', business: '', area: '', category: 'honey-dates' as Category, phone: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k: keyof typeof f) => (v: string) => setF((x) => ({ ...x, [k]: v }))

  if (ready && user) return <Navigate to={dashboardPath(user.role)} replace />

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (busy) return
    const next_: Record<string, string> = {}
    const err = (c: AuthError) => t(authErrorKey(c))
    if (clean(f.name, LIMITS.name).length < 2) next_.name = err('name')
    if (!isValidEmail(normaliseEmail(f.email))) next_.email = err('invalidEmail')
    if (f.password.length < 8) next_.password = err('shortPassword')
    if (f.confirm !== f.password) next_.confirm = err('mismatch')
    if (role === 'maker') {
      if (clean(f.business, LIMITS.name).length < 2) next_.business = err('name')
      if (clean(f.area, LIMITS.name).length < 2) next_.area = err('area')
      if (!isValidPhone(f.phone)) next_.phone = err('phone')
    }
    setErrors(next_)
    setFormError('')
    if (Object.keys(next_).length > 0) return
    setBusy(true)
    const res = await register({
      name: f.name,
      email: f.email,
      password: f.password,
      confirm: f.confirm,
      role,
      maker: role === 'maker' ? { businessName: f.business, area: f.area, category: f.category, phone: f.phone } : undefined,
    })
    setBusy(false)
    if (!res.ok) {
      if (res.error === 'emailTaken') setErrors({ email: err('emailTaken') })
      else setFormError(err(res.error))
      return
    }
    notify(t('toast.registered'))
    navigate(role === 'maker' ? '/dashboard/maker' : next ?? '/dashboard/customer', { replace: true })
  }

  const cards: { id: Role; icon: typeof Sprout; title: 'role.customer' | 'role.maker'; text: 'auth.role.customer.text' | 'auth.role.maker.text' }[] = [
    { id: 'customer', icon: ShoppingBasket, title: 'role.customer', text: 'auth.role.customer.text' },
    { id: 'maker', icon: Sprout, title: 'role.maker', text: 'auth.role.maker.text' },
  ]

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold">{t('auth.register')}</h1>
        <p className="mt-1 text-ink-soft">{t('auth.register.lead')}</p>
      </header>
      <DemoNotice />

      <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-line bg-white p-4">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">{t('auth.role.legend')}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {cards.map(({ id, icon: Icon, title, text }) => (
              <label key={id} className="relative block cursor-pointer">
                <input type="radio" name="role" value={id} checked={role === id} onChange={() => setRole(id)} className="peer sr-only" />
                <span className="flex h-full gap-3 rounded-2xl border-2 border-line p-3 peer-checked:border-palm-700 peer-checked:bg-palm-50 peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-terra-600">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-soft text-palm-800"><Icon size={20} aria-hidden="true" /></span>
                  <span>
                    <span className="block font-semibold">{t(title)}</span>
                    <span className="block text-sm text-ink-soft">{t(text)}</span>
                    {role === id && <span className="mt-1 block text-xs font-bold text-palm-700">{t('auth.role.selected')}</span>}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <TextField id="reg-name" label={t('auth.name')} value={f.name} onChange={set('name')} autoComplete="name" maxLength={LIMITS.name} error={errors.name} />
        <TextField id="reg-email" label={t('auth.email')} type="email" inputMode="email" ltrValue autoComplete="email" value={f.email} onChange={set('email')} maxLength={LIMITS.email} error={errors.email} />
        <TextField id="reg-password" label={t('auth.password')} type="password" ltrValue autoComplete="new-password" value={f.password} onChange={set('password')} maxLength={LIMITS.password} hint={t('auth.password.hint')} error={errors.password} />
        <TextField id="reg-confirm" label={t('auth.confirm')} type="password" ltrValue autoComplete="new-password" value={f.confirm} onChange={set('confirm')} maxLength={LIMITS.password} error={errors.confirm} />

        {role === 'maker' && (
          <fieldset className="space-y-4 rounded-xl border border-line p-3">
            <legend className="px-1 text-sm font-semibold">{t('auth.maker.legend')}</legend>
            <p className="text-sm text-ink-soft">{t('auth.maker.pendingNote')}</p>
            <TextField id="reg-business" label={t('join.f.name')} value={f.business} onChange={set('business')} maxLength={LIMITS.name} error={errors.business} />
            <TextField id="reg-area" label={t('join.f.area')} value={f.area} onChange={set('area')} placeholder={t('join.f.areaPh')} maxLength={LIMITS.name} error={errors.area} />
            <SelectField id="reg-cat" label={t('join.f.category')} value={f.category} onChange={(v) => set('category')(v)}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{tr(c.label)}</option>
              ))}
            </SelectField>
            <TextField id="reg-phone" label={t('join.f.phone')} type="tel" inputMode="tel" ltrValue autoComplete="tel" value={f.phone} onChange={set('phone')} maxLength={LIMITS.phone} error={errors.phone} />
          </fieldset>
        )}

        {formError && <p role="alert" className="rounded-xl bg-terra-600/10 p-3 text-sm font-semibold text-terra-700">{formError}</p>}
        <button type="submit" disabled={busy || !ready} className={`${btnPrimary} w-full min-h-12`}>
          <UserPlus size={18} aria-hidden="true" /> {t('auth.register')}
        </button>
        <p className="text-center text-sm">
          {t('auth.haveAccount')}{' '}
          <Link to="/login" className="-my-3 inline-block py-3 font-semibold text-terra-700 underline">{t('auth.login')}</Link>
        </p>
      </form>
      <p className="text-xs text-ink-soft">{t('auth.honesty')}</p>
    </div>
  )
}
