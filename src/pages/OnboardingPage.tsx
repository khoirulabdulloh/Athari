import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { BadgeCheck, ExternalLink, PartyPopper } from 'lucide-react'
import { categories } from '../data/makers'
import type { Category } from '../types'
import { isArray, loadJson, saveJson } from '../lib/storage'

interface CheckItem {
  id: string
  label: string
}

const licence: CheckItem[] = [
  { id: 'lic-1', label: 'I have looked up which licence type fits a home-based business (for example Tajer Abu Dhabi / Mobdea)' },
  { id: 'lic-2', label: 'I have a UAE Pass or Emirates ID ready to sign in to TAMM' },
  { id: 'lic-3', label: 'I have started or completed my licence application on TAMM' },
]

const food: CheckItem[] = [
  { id: 'food-1', label: 'I have read ADAFSA guidance for selling honey, dates or other food products' },
  { id: 'food-2', label: 'I keep my preparation and storage area clean and my products covered and labelled' },
  { id: 'food-3', label: 'I know which labelling details are expected on packaged food (checked with ADAFSA)' },
  { id: 'food-4', label: 'I have asked ADAFSA or my licensing contact whether my product needs a permit or inspection' },
]

const CHECK_KEY = 'athari.onboarding.checks'
const inputCls = 'min-h-11 w-full rounded-xl border border-[#8a7447] bg-white px-3 text-base focus:border-palm-700'
const isStrings = (v: unknown): v is string[] => isArray(v) && v.every((x) => typeof x === 'string')

function Checklist({ title, intro, link, items, checked, toggle }: {
  title: string
  intro: string
  link: { href: string; label: string }
  items: CheckItem[]
  checked: string[]
  toggle: (id: string) => void
}) {
  return (
    <fieldset className="rounded-2xl border border-sand-200 bg-white p-4">
      <legend className="px-1 font-display text-lg font-bold">{title}</legend>
      <p className="mb-3 text-sm text-ink-soft">{intro}</p>
      <ul className="space-y-1">
        {items.map((it) => (
          <li key={it.id}>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg py-2 hover:bg-sand-50">
              <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-palm-700 outline outline-1 outline-[#8a7447]" checked={checked.includes(it.id)} onChange={() => toggle(it.id)} />
              <span className="text-sm">{it.label}</span>
            </label>
          </li>
        ))}
      </ul>
      <a href={link.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-terra-700 underline">
        {link.label} <ExternalLink size={14} aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </fieldset>
  )
}

export default function OnboardingPage() {
  const [checked, setChecked] = useState<string[]>(() => loadJson(CHECK_KEY, [], isStrings))
  const [form, setForm] = useState({ name: '', area: '', category: 'honey-dates' as Category, phone: '', about: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState<typeof form | null>(null)

  useEffect(() => saveJson(CHECK_KEY, checked), [checked])

  const total = licence.length + food.length
  const done = checked.filter((id) => [...licence, ...food].some((i) => i.id === id)).length
  const pct = Math.round((done / total) * 100)
  const toggle = (id: string) => setChecked((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  function submit(e: FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name or business name.'
    if (form.area.trim().length < 2) next.area = 'Please enter your village or area.'
    if (!/^\d{8,15}$/.test(form.phone.replace(/[\s+()-]/g, ''))) next.phone = 'Enter a phone number with 8 to 15 digits.'
    if (form.about.trim().length < 5) next.about = 'Tell us briefly what you make.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSubmitted(form)
  }

  const err = (k: string) => (errors[k] ? <p id={`${k}-err`} className="mt-1 text-sm font-medium text-terra-700">{errors[k]}</p> : null)
  const aria = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold">Join as a maker</h1>
        <p className="mt-1 text-ink-soft">
          Making honey, dates, crafts or food at home in Al Dhafra? You are welcome here. Start with the form, then work through the
          readiness checklist at your own pace.
        </p>
      </header>

      <a href="#join-h" onClick={(e) => { e.preventDefault(); document.getElementById('join-h')?.scrollIntoView({ behavior: 'smooth' }) }} className="inline-flex min-h-11 items-center font-semibold text-terra-700 underline">
        Jump to the form
      </a>

      <section aria-labelledby="ready-h" className="space-y-4">
        <h2 id="ready-h" className="font-display text-2xl font-bold">UAE legal readiness</h2>
        <p className="rounded-xl bg-sand-100 p-3 text-sm">
          This checklist is general guidance only, not legal advice. Requirements change, so please confirm the current rules,
          documents and any fees on the official TAMM and ADAFSA portals.
        </p>
        <div>
          <div className="mb-1 flex justify-between text-sm font-semibold">
            <span id="prog-l">Readiness progress</span>
            <span>{done} of {total} done</span>
          </div>
          <div role="progressbar" aria-labelledby="prog-l" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-3 overflow-hidden rounded-full bg-sand-200">
            <div className="h-full bg-palm-600 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <Checklist
          title="Licence via TAMM"
          intro="Abu Dhabi offers pathways for home-based and small businesses, such as Tajer Abu Dhabi / Mobdea, through the TAMM government portal."
          link={{ href: 'https://www.tamm.abudhabi', label: 'Open TAMM Abu Dhabi' }}
          items={licence}
          checked={checked}
          toggle={toggle}
        />
        <Checklist
          title="Food-safety awareness (ADAFSA)"
          intro="If you sell honey, dates or any food product, the Abu Dhabi Agriculture and Food Safety Authority sets expectations for safe handling."
          link={{ href: 'https://www.adafsa.gov.abudhabi', label: 'Open ADAFSA' }}
          items={food}
          checked={checked}
          toggle={toggle}
        />
      </section>

      <section aria-labelledby="join-h" className="space-y-4">
        <h2 id="join-h" className="font-display text-2xl font-bold">Your details</h2>
        {submitted ? (
          <div role="status" className="rounded-3xl border-2 border-palm-600 bg-palm-50 p-5">
            <p className="flex items-center gap-2 font-display text-xl font-bold text-palm-800">
              <PartyPopper aria-hidden="true" /> Thank you, {submitted.name}!
            </p>
            <div className="mt-3 rounded-2xl bg-white p-4">
              <p className="inline-flex items-center gap-1 rounded-full bg-sand-200 px-2.5 py-1 text-xs font-semibold">
                <BadgeCheck size={14} aria-hidden="true" /> Verified Maker preview
              </p>
              <p className="mt-2 font-semibold">{submitted.name}</p>
              <p className="text-sm text-ink-soft">
                {submitted.area}, Al Dhafra | {categories.find((c) => c.id === submitted.category)?.label}
              </p>
              <p className="mt-1 text-sm">{submitted.about}</p>
            </div>
            <p className="mt-3 text-sm text-ink-soft">
              This is a preview only. Nothing was sent anywhere. Verification will be a roadmap partner flow with the relevant authorities.
            </p>
            <button type="button" onClick={() => setSubmitted(null)} className="mt-3 min-h-11 rounded-lg px-3 font-semibold text-palm-800 hover:bg-palm-100">
              Edit details
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-sand-200 bg-white p-4">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-semibold">Maker or business name</label>
              <input id="name" className={inputCls} value={form.name} onChange={set('name')} autoComplete="name" {...aria('name')} />
              {err('name')}
            </div>
            <div>
              <label htmlFor="area" className="mb-1 block text-sm font-semibold">Village or area</label>
              <input id="area" className={inputCls} value={form.area} onChange={set('area')} placeholder="For example Liwa" {...aria('area')} />
              {err('area')}
            </div>
            <div>
              <label htmlFor="cat" className="mb-1 block text-sm font-semibold">Category</label>
              <select id="cat" className={inputCls} value={form.category} onChange={set('category')}>
                {categories.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="mphone" className="mb-1 block text-sm font-semibold">Phone (WhatsApp)</label>
              <input id="mphone" type="tel" inputMode="tel" className={inputCls} value={form.phone} onChange={set('phone')} autoComplete="tel" {...aria('phone')} />
              {err('phone')}
            </div>
            <div>
              <label htmlFor="about" className="mb-1 block text-sm font-semibold">What do you make?</label>
              <textarea id="about" rows={3} className={`${inputCls} py-2`} value={form.about} onChange={set('about')} {...aria('about')} />
              {err('about')}
            </div>
            <button type="submit" className="min-h-12 w-full rounded-xl bg-palm-700 px-4 font-semibold text-white hover:bg-palm-800">
              Submit preview application
            </button>
            <p className="text-center text-xs text-ink-soft">Preview only. This is not real verification and nothing is sent.</p>
          </form>
        )}
      </section>
    </div>
  )
}
