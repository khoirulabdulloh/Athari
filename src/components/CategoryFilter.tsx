import { categories } from '../data/makers'
import type { Category } from '../types'

interface Props {
  value: Category | 'all'
  onChange: (v: Category | 'all') => void
}

export default function CategoryFilter({ value, onChange }: Props) {
  return (
    <div role="group" aria-label="Filter makers by category" className="flex flex-wrap gap-2">
      {categories.map((c) => {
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
                : 'border-[#8a7447] bg-white text-ink hover:bg-sand-100'
            }`}
          >
            {c.label}
          </button>
        )
      })}
    </div>
  )
}
