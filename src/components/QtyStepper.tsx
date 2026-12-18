import { Minus, Plus } from 'lucide-react'
import { useI18n } from '../i18n'

interface Props {
  value: number
  onChange: (v: number) => void
  label: string
}

export default function QtyStepper({ value, onChange, label }: Props) {
  const { t } = useI18n()
  const btn = 'flex size-11 items-center justify-center rounded-lg border-2 border-ctrl bg-white hover:bg-soft disabled:border-dashed disabled:border-ctrl disabled:bg-soft disabled:text-ink-soft/50'
  return (
    <div className="inline-flex items-center gap-1" role="group" aria-label={label}>
      <button type="button" className={btn} aria-label={t('qty.decrease')} disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Minus size={16} aria-hidden="true" />
      </button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} aria-label={t('qty.increase')} disabled={value >= 99} onClick={() => onChange(value + 1)}>
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
