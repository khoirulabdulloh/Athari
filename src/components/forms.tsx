import type { ReactNode } from 'react'
import type { LocalizedText } from '../types'
import { useI18n } from '../i18n'

export const inputCls = 'min-h-11 w-full rounded-xl border border-ctrl bg-white px-3 text-base focus:border-palm-700 disabled:bg-soft'
export const btnPrimary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-palm-700 px-4 text-sm font-semibold text-white hover:bg-palm-800 disabled:opacity-60'
export const btnTerra = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-terra-600 px-4 text-sm font-semibold text-white hover:bg-terra-700 disabled:opacity-60'
export const btnOutline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-palm-700 px-4 text-sm font-semibold text-palm-700 hover:bg-soft disabled:opacity-60'
export const btnDanger = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-terra-700 px-4 text-sm font-semibold text-terra-700 hover:bg-soft disabled:opacity-60'

interface TextFieldProps {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  error?: string
  hint?: string
  autoComplete?: string
  maxLength?: number
  dir?: 'ltr' | 'rtl'
  rows?: number
  inputMode?: 'text' | 'tel' | 'email' | 'numeric' | 'decimal'
  placeholder?: string
  required?: boolean
  /** Tel and email values are always typed left to right. */
  ltrValue?: boolean
}

export function TextField({ id, label, value, onChange, type = 'text', error, hint, autoComplete, maxLength, dir, rows, inputMode, placeholder, required, ltrValue }: TextFieldProps) {
  const describedBy = [error ? `${id}-err` : '', hint ? `${id}-hint` : ''].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    value,
    maxLength,
    placeholder,
    autoComplete,
    required,
    dir: ltrValue ? 'ltr' : dir,
    'aria-invalid': !!error,
    'aria-describedby': describedBy,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    className: `${inputCls} ${rows ? 'py-2' : ''} ${ltrValue ? 'rtl:text-end' : ''}`,
  }
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">{label}</label>
      {rows ? <textarea {...common} rows={rows} /> : <input {...common} type={type} inputMode={inputMode} />}
      {hint && <p id={`${id}-hint`} className="mt-1 text-xs text-ink-soft">{hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1 text-sm font-medium text-terra-700">{error}</p>}
    </div>
  )
}

interface BiFieldProps {
  id: string
  label: string
  value: LocalizedText
  onChange: (v: LocalizedText) => void
  rows?: number
  maxLength?: number
  error?: string
  hint?: string
}

/** Two inputs, English and Arabic, for content that is shown in both languages. */
export function BiField({ id, label, value, onChange, rows, maxLength, error, hint }: BiFieldProps) {
  const { t } = useI18n()
  return (
    <fieldset className="rounded-xl border border-line p-3">
      <legend className="px-1 text-sm font-semibold">{label}</legend>
      <div className="grid gap-3 md:grid-cols-2">
        <TextField id={`${id}-en`} label={t('field.en')} value={value.en} onChange={(en) => onChange({ ...value, en })} dir="ltr" rows={rows} maxLength={maxLength} error={error} />
        <TextField id={`${id}-ar`} label={t('field.ar')} value={value.ar} onChange={(ar) => onChange({ ...value, ar })} dir="rtl" rows={rows} maxLength={maxLength} />
      </div>
      {hint && <p className="mt-2 text-xs text-ink-soft">{hint}</p>}
    </fieldset>
  )
}

export function SelectField({ id, label, value, onChange, children }: { id: string; label: string; value: string; onChange: (v: string) => void; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">{label}</label>
      <select id={id} className={inputCls} value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </div>
  )
}
