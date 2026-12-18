import { allLabel, categories } from '../data/makers'
import { useI18n } from '../i18n'
import type { Category } from '../types'

interface Props {
  value: Category | 'all'
  onChange: (v: Category | 'all') => void
}

export default function CategoryFilter({ value, onChange }: Props) {
  const { t, tr } = useI18n()
  const items = [{ id: 'all' as const, label: allLabel }, ...categories]
  return (
    <div role="group" aria-label={t('filter.label')} className="flex flex-wrap gap-2">
      {items.map((c) => {
        const active = value === c.id
        return (
          <button
            key={c.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(c.id)}
            className={`min-h-11 shrink-0 rounded-full border px-4 text-[13px] font-semibold transition ${
              active
                ? 'border-palm-700 bg-palm-700 text-white'
                : 'border-ctrl bg-white text-ink hover:bg-soft'
            }`}
          >
            {tr(c.label)}
          </button>
        )
      })}
    </div>
  )
}
