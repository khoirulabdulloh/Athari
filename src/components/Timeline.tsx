import type { TimelineEntry } from '../types'
import { useI18n } from '../i18n'

// Vertical timeline. The line sits on the start side, so it mirrors automatically in RTL.
export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const { tr } = useI18n()
  return (
    <ol className="relative ms-2 space-y-5 border-s-2 border-sand-300">
      {entries.map((e) => (
        <li key={e.year} className="relative ps-6">
          <span aria-hidden="true" className="absolute -start-[9px] top-1 size-4 rounded-full border-[3px] border-white bg-terra-600 ring-1 ring-terra-600" />
          <p className="text-sm font-bold text-terra-700">{e.year}</p>
          <p className="text-sm text-ink">{tr(e.text)}</p>
        </li>
      ))}
    </ol>
  )
}
