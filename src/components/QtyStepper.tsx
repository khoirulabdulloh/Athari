import { Minus, Plus } from 'lucide-react'

interface Props {
  value: number
  onChange: (v: number) => void
  label: string
}

export default function QtyStepper({ value, onChange, label }: Props) {
  const btn = 'flex size-11 items-center justify-center rounded-lg border-2 border-ink-soft/60 bg-white hover:bg-sand-100 disabled:border-dashed disabled:border-sand-300 disabled:bg-sand-100 disabled:text-ink-soft/50'
  return (
    <div className="inline-flex items-center gap-1" role="group" aria-label={label}>
      <button type="button" className={btn} aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Minus size={16} aria-hidden="true" />
      </button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} aria-label="Increase quantity" disabled={value >= 99} onClick={() => onChange(value + 1)}>
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
