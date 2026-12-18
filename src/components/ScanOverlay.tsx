import { ScanLine } from 'lucide-react'
import { useI18n } from '../i18n'

export default function ScanOverlay() {
  const { t } = useI18n()
  return (
    <div
      role="alert"
      aria-label={t('scan.aria')}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-6 bg-ink/90 p-6 text-white"
    >
      <div className="relative size-56 overflow-hidden rounded-3xl border-4 border-line sm:size-64">
        <div className="absolute inset-0 grid place-items-center opacity-30">
          <ScanLine size={96} aria-hidden="true" />
        </div>
        <div className="animate-scan-line absolute inset-x-3 h-1 rounded bg-terra-500 shadow-[0_0_14px_3px_rgba(196,98,63,0.8)]" />
      </div>
      <p className="text-lg font-semibold">{t('scan.text')}</p>
    </div>
  )
}
