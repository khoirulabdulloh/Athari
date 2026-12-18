import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Lang, LocalizedText } from '../types'
import { en } from './en'
import type { TKey } from './en'
import { ar } from './ar'

const STORAGE_KEY = 'athari.lang'
const dictionaries = { en, ar }

export type Vars = Record<string, string | number>

function detectLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'ar') return stored
  } catch {
    // Storage may be unavailable; fall through to the browser language.
  }
  return window.navigator.language?.toLowerCase().startsWith('ar') ? 'ar' : 'en'
}

interface I18n {
  lang: Lang
  dir: 'ltr' | 'rtl'
  setLang: (lang: Lang) => void
  t: (key: TKey, vars?: Vars) => string
  /** Pick the current language from a LocalizedText value. */
  tr: (text: LocalizedText) => string
  /** Name to show for an account: the Arabic display name is used on Arabic pages when the account has one. */
  displayName: (user: { name: string; nameAr?: string }) => string
  /** Prices use Western digits in both languages: "AED 85" or "85 د.إ". */
  formatPrice: (aed: number) => string
  /** Dates use Western digits and the Gregorian calendar in both languages. */
  formatDateTime: (iso: string) => string
}

const I18nContext = createContext<I18n | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang, dir])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore: the choice then lasts only for this visit.
    }
  }, [])

  const value = useMemo<I18n>(() => {
    const dict = dictionaries[lang]
    return {
      lang,
      dir,
      setLang,
      t: (key, vars) => {
        const text = dict[key]
        return vars ? text.replace(/\{(\w+)\}/g, (m, name: string) => (name in vars ? String(vars[name]) : m)) : text
      },
      tr: (text) => text[lang],
      displayName: (u) => (lang === 'ar' && u.nameAr ? u.nameAr : u.name),
      formatPrice: (aed) => (lang === 'ar' ? `${aed} د.إ` : `AED ${aed}`),
      formatDateTime: (iso) =>
        new Date(iso).toLocaleString(lang === 'ar' ? 'ar-AE-u-ca-gregory-nu-latn' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
    }
  }, [lang, dir, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}

/** Sets document.title for the current route and language. Without a title the site-wide title is used. */
export function usePageTitle(title?: string): void {
  const { t, lang } = useI18n()
  useEffect(() => {
    document.title = title ? `${title} | ${lang === 'ar' ? 'أثري' : 'Athari'}` : t('meta.title')
  }, [title, t, lang])
  useEffect(() => {
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
  }, [t])
}
