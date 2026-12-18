// Simple tab bar for dashboards. Buttons switch the visible section; the current one is marked with aria-current.
export interface TabItem<T extends string> {
  id: T
  label: string
  count?: number
}

export default function Tabs<T extends string>({ items, value, onChange, label }: { items: TabItem<T>[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <nav aria-label={label} className="-mx-4 overflow-x-auto px-4">
      <ul className="flex min-w-max gap-1 border-b border-line">
        {items.map((it) => {
          const active = it.id === value
          return (
            <li key={it.id}>
              <button
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onChange(it.id)}
                className={`flex min-h-11 items-center gap-2 border-b-2 px-3 text-sm font-semibold ${active ? 'border-terra-600 text-palm-700' : 'border-transparent text-ink hover:text-palm-700'}`}
              >
                {it.label}
                {it.count !== undefined && it.count > 0 && <span className="rounded-full bg-palm-700 px-1.5 text-xs font-bold text-white">{it.count}</span>}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
