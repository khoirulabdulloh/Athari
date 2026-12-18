import { Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'

export default function NotFound({ title = 'Page not found', text = 'That page does not exist.' }: { title?: string; text?: string }) {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <SearchX className="mx-auto mb-4 text-terra-600" size={48} aria-hidden="true" />
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-ink-soft">{text}</p>
      <Link to="/" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-palm-700 px-5 font-semibold text-white hover:bg-palm-800">
        Back to makers
      </Link>
    </div>
  )
}
