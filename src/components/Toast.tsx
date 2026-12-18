import { CheckCircle2, X } from 'lucide-react'
import { useStore } from '../store'

export default function Toasts() {
  const { toasts, dismissToast } = useStore()
  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex flex-col items-center gap-2 px-4 md:bottom-6"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-slide-up pointer-events-auto flex items-center gap-2 rounded-xl bg-palm-800 py-2 pl-4 pr-2 text-sm font-medium text-white shadow-lg"
        >
          <CheckCircle2 size={18} aria-hidden="true" />
          {t.text}
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            aria-label="Dismiss message"
            className="flex size-11 items-center justify-center rounded-lg hover:bg-white/15"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  )
}
