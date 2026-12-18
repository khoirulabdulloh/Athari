import { Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { useI18n, usePageTitle } from '../i18n'

export default function NotFound({ title, text }: { title?: string; text?: string }) {
  const { t } = useI18n()
  const heading = title ?? t('notFound.title')
  usePageTitle(heading)
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <SearchX className="mx-auto mb-4 text-terra-600" size={48} aria-hidden="true" />
      <h1 className="font-display text-2xl font-bold">{heading}</h1>
      <p className="mt-2 text-ink-soft">{text ?? t('notFound.text')}</p>
      <Link to="/makers" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-palm-700 px-5 font-semibold text-white hover:bg-palm-800">
        {t('notFound.back')}
      </Link>
    </div>
  )
}
