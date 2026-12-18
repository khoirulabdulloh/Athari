import { useI18n } from '../i18n'
import type { Lang } from '../types'

const options: { id: Lang; label: 'lang.en' | 'lang.ar'; name: 'lang.enName' | 'lang.arName' }[] = [
  { id: 'en', label: 'lang.en', name: 'lang.enName' },
  { id: 'ar', label: 'lang.ar', name: 'lang.arName' },
]

// Segmented EN | العربية control. Each segment is a 44px touch target.
export default function LanguageSwitcher() {
  const { t, lang, setLang } = useI18n()
  return (
    <div role="group" aria-label={t('lang.label')} className="flex overflow-hidden rounded-xl border border-ctrl bg-white" dir="ltr">
      {options.map((o) => {
        const active = lang === o.id
        return (
          <button
            key={o.id}
            type="button"
            lang={o.id}
            aria-pressed={active}
            aria-label={t(o.name)}
            onClick={() => setLang(o.id)}
            className={`min-h-11 min-w-10 px-2 text-[13px] font-semibold ${active ? 'bg-palm-700 text-white' : 'text-ink hover:bg-soft'}`}
          >
            {t(o.label)}
          </button>
        )
      })}
    </div>
  )
}
