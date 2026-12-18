import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { dashboardPath, useAuth } from '../auth'
import { useI18n, usePageTitle } from '../i18n'
import type { TKey } from '../i18n/en'
import { isArray, loadJson, saveJson } from '../lib/storage'

interface CheckItem {
  id: string
  label: TKey
}

const licence: CheckItem[] = [
  { id: 'lic-1', label: 'join.lic.1' },
  { id: 'lic-2', label: 'join.lic.2' },
  { id: 'lic-3', label: 'join.lic.3' },
]

const food: CheckItem[] = [
  { id: 'food-1', label: 'join.food.1' },
  { id: 'food-2', label: 'join.food.2' },
  { id: 'food-3', label: 'join.food.3' },
  { id: 'food-4', label: 'join.food.4' },
]

const CHECK_KEY = 'athari.onboarding.checks'
const isStrings = (v: unknown): v is string[] => isArray(v) && v.every((x) => typeof x === 'string')

function Checklist({ title, intro, link, items, checked, toggle }: {
  title: string
  intro: string
  link: { href: string; label: string }
  items: CheckItem[]
  checked: string[]
  toggle: (id: string) => void
}) {
  const { t } = useI18n()
  return (
    <fieldset className="rounded-2xl border border-line bg-white p-4">
      <legend className="px-1 font-display text-lg font-bold">{title}</legend>
      <p className="mb-3 text-sm text-ink-soft">{intro}</p>
      <ul className="space-y-1">
        {items.map((it) => (
          <li key={it.id}>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg py-2 hover:bg-soft">
              <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-palm-700 outline outline-1 outline-ctrl" checked={checked.includes(it.id)} onChange={() => toggle(it.id)} />
              <span className="text-sm">{t(it.label)}</span>
            </label>
          </li>
        ))}
      </ul>
      <a href={link.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-terra-700 underline">
        {link.label} <ExternalLink size={14} className="rtl:-scale-x-100" aria-hidden="true" />
        <span className="sr-only"> {t('join.newTab')}</span>
      </a>
    </fieldset>
  )
}

function ReadinessChecklist({ storageKey }: { storageKey: string }) {
  const { t } = useI18n()
  const [checked, setChecked] = useState<string[]>(() => loadJson(storageKey, [], isStrings))
  useEffect(() => {
    saveJson(storageKey, checked)
  }, [storageKey, checked])

  const total = licence.length + food.length
  const done = checked.filter((id) => [...licence, ...food].some((i) => i.id === id)).length
  const pct = Math.round((done / total) * 100)
  const toggle = (id: string) => setChecked((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  return (
    <>
      <div>
        <div className="mb-1 flex justify-between text-sm font-semibold">
          <span id="prog-l">{t('join.progress')}</span>
          <span>{t('join.progressCount', { done, total })}</span>
        </div>
        <div role="progressbar" aria-labelledby="prog-l" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-3 overflow-hidden rounded-full bg-sand-200">
          <div className="h-full bg-palm-600 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <Checklist
        title={t('join.lic.title')}
        intro={t('join.lic.intro')}
        link={{ href: 'https://www.tamm.abudhabi', label: t('join.lic.link') }}
        items={licence}
        checked={checked}
        toggle={toggle}
      />
      <Checklist
        title={t('join.food.title')}
        intro={t('join.food.intro')}
        link={{ href: 'https://www.adafsa.gov.abudhabi', label: t('join.food.link') }}
        items={food}
        checked={checked}
        toggle={toggle}
      />
    </>
  )
}

export default function OnboardingPage() {
  const { t } = useI18n()
  usePageTitle(t('title.join'))
  const { user, ready } = useAuth()
  const isMaker = user?.role === 'maker'
  const cta = 'inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-base font-semibold'

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold">{t('join.title')}</h1>
        <p className="mt-1 text-ink-soft">{t('join.lead')}</p>
      </header>

      <section aria-labelledby="join-h" className="space-y-3 rounded-3xl border-2 border-palm-600 bg-palm-50 p-5">
        <h2 id="join-h" className="font-display text-2xl font-bold">{isMaker ? t('join.cta.makerTitle') : t('join.cta.title')}</h2>
        <p className="text-sm">{isMaker ? t('join.cta.makerText') : t('join.cta.text')}</p>
        {ready && (
          isMaker ? (
            <Link to={dashboardPath('maker')} className={`${cta} bg-palm-700 text-white hover:bg-palm-800`}>{t('join.cta.dashboard')}</Link>
          ) : user ? (
            <p className="text-sm font-semibold">{t('join.cta.otherRole')}</p>
          ) : (
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link to="/register?role=maker" className={`${cta} bg-terra-600 text-white hover:bg-terra-700`}>{t('join.cta.register')}</Link>
              <Link to="/login?next=%2Fonboarding" className={`${cta} border-2 border-palm-700 text-palm-700 hover:bg-soft`}>{t('auth.login')}</Link>
            </div>
          )
        )}
      </section>

      <section aria-labelledby="ready-h" className="space-y-4">
        <h2 id="ready-h" className="font-display text-2xl font-bold">{t('join.ready')}</h2>
        <p className="rounded-xl bg-soft p-3 text-sm">{t('join.disclaimer')}</p>
        {isMaker && <p className="text-sm text-ink-soft">{t('join.tied')}</p>}
        {ready && <ReadinessChecklist key={isMaker ? user.id : 'device'} storageKey={isMaker ? `${CHECK_KEY}.${user.id}` : CHECK_KEY} />}
      </section>
    </div>
  )
}
