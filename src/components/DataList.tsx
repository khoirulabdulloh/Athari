import type { ReactNode } from 'react'

export interface Column<T> {
  header: string
  cell: (row: T) => ReactNode
  /** Shown as the card title on mobile. */
  primary?: boolean
}

interface Props<T> {
  caption: string
  rows: T[]
  rowKey: (row: T) => string
  columns: Column<T>[]
  empty: string
}

// A real table from md up, a list of cards on phones.
export default function DataList<T>({ caption, rows, rowKey, columns, empty }: Props<T>) {
  if (rows.length === 0) return <p className="rounded-xl border border-dashed border-ctrl p-6 text-center text-sm text-ink-soft">{empty}</p>
  const primary = columns.find((c) => c.primary) ?? columns[0]
  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-line bg-white md:block">
        <table className="w-full text-start text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-soft">
            <tr>
              {columns.map((c) => (
                <th key={c.header} scope="col" className="px-3 py-2 text-start font-semibold">{c.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={rowKey(r)} className="border-t border-line align-top">
                {columns.map((c) => (
                  <td key={c.header} className="px-3 py-2">{c.cell(r)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul aria-label={caption} className="space-y-3 md:hidden">
        {rows.map((r) => (
          <li key={rowKey(r)} className="rounded-2xl border border-line bg-white p-3 text-sm">
            <div className="font-semibold">{primary.cell(r)}</div>
            <dl className="mt-2 space-y-1.5">
              {columns.filter((c) => c !== primary).map((c) => (
                <div key={c.header} className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                  <dt className="text-ink-soft">{c.header}</dt>
                  <dd className="text-end">{c.cell(r)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  )
}
