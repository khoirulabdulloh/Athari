import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BadgeCheck, EyeOff, Star, Trash2 } from 'lucide-react'
import { useAuth } from '../auth'
import { repoErrorKey } from '../data/errors'
import { useMakers, useOrders } from '../data/repository'
import type { Actor } from '../data/repository'
import {
  REPLY_MAX, REVIEW_MAX, cleanReviewText, REVIEW_MIN, deleteReview, postReview, ratingStats, replyText, replyToReview, reviewText,
  setReviewStatus, showsVerified, useReviews, visibleReviewsFor,
} from '../data/reviews'
import { useI18n } from '../i18n'
import { useStore } from '../store'
import type { LocalizedText, Maker, Review } from '../types'
import ConfirmDialog from './ConfirmDialog'
import { btnDanger, btnOutline, btnPrimary, inputCls } from './forms'

/** Five stars. Filled and outline shapes carry the value, so colour is not the only signal. */
export function StarRating({ value, size = 16 }: { value: number; size?: number }) {
  const { t } = useI18n()
  const filled = Math.round(value)
  return (
    <span className="inline-flex items-center">
      <span className="inline-flex gap-0.5 text-terra-600" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={size} fill={i < filled ? 'currentColor' : 'none'} strokeWidth={i < filled ? 1.5 : 2} />
        ))}
      </span>
      <span className="sr-only">{t('rev.outOf', { n: Number(value.toFixed(1)) })}</span>
    </span>
  )
}

export function useRatingStats(makerId: string) {
  return ratingStats(useReviews(), makerId)
}

const countLabel = (t: ReturnType<typeof useI18n>['t'], n: number) => (n === 1 ? t('rev.count.one') : t('rev.count.many', { n }))

/** Compact summary for maker cards: stars, average and count, or a quiet "no reviews yet". */
export function RatingSummary({ makerId }: { makerId: string }) {
  const { t } = useI18n()
  const s = useRatingStats(makerId)
  if (s.count === 0) return <p className="text-xs text-ink-soft">{t('card.noRating')}</p>
  return (
    <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-ink-soft">
      <StarRating value={s.average} size={14} />
      <span className="font-semibold text-ink"><bdi>{s.average.toFixed(1)}</bdi></span>
      <span>({countLabel(t, s.count)})</span>
    </p>
  )
}

function ReviewCard({ review, children, showMaker, makerName }: { review: Review; children?: ReactNode; showMaker?: boolean; makerName?: string }) {
  const { t, lang, formatDateTime } = useI18n()
  useOrders() // re-render when an order status changes, so the Verified badge follows the current orders
  const { user } = useAuth()
  const name = lang === 'ar' && review.authorNameAr ? review.authorNameAr : review.authorName
  return (
    <li className={`rounded-2xl border p-4 ${review.status === 'hidden' ? 'border-dashed border-ctrl bg-soft' : 'border-line bg-white'}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <StarRating value={review.rating} />
        <p className="font-semibold"><bdi>{name}</bdi></p>
        <p className="text-xs text-ink-soft">
          {formatDateTime(review.createdAt)}
          {review.updatedAt ? ` · ${t('rev.edited')}` : ''}
        </p>
      </div>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {review.authorId === 'seed' && <span className="rounded-full bg-sand-100 px-2 py-0.5 text-xs font-semibold text-ink">{t('rev.sample')}</span>}
        {showsVerified(review) && (
          <span className="inline-flex items-center gap-1 rounded-full bg-palm-100 px-2 py-0.5 text-xs font-semibold text-palm-800">
            <BadgeCheck size={14} aria-hidden="true" /> {t('rev.verified')}
          </span>
        )}
        {review.status === 'hidden' && (
          <span className="inline-flex items-center gap-1 rounded-full bg-terra-600/10 px-2 py-0.5 text-xs font-semibold text-terra-700">
            <EyeOff size={14} aria-hidden="true" /> {t('rev.hiddenBadge')}
          </span>
        )}
        {showMaker && makerName && <span className="text-xs text-ink-soft">{t('rev.on', { maker: makerName })}</span>}
      </div>
      {review.status === 'hidden' && user && review.authorId === user.id && (
        <p role="status" className="mt-2 rounded-lg bg-terra-600/10 p-2 text-xs font-semibold text-terra-700">{t('rev.hiddenByMod')}</p>
      )}
      <p dir="auto" className="mt-2 whitespace-pre-line break-words">{reviewText(review, lang)}</p>
      {review.reply && (
        <div className="mt-3 rounded-xl bg-palm-50 p-3 text-sm">
          <p className="font-semibold text-palm-800">{t('rev.reply.title')}</p>
          <p dir="auto" className="mt-1 whitespace-pre-line break-words">{replyText(review, lang)}</p>
          {review.editedAfterReply && <p className="mt-1 text-xs text-ink-soft">{t('rev.editedAfterReply')}</p>}
        </div>
      )}
      {children}
    </li>
  )
}

function StarInput({ value, onChange, error }: { value: number; onChange: (n: number) => void; error?: string }) {
  const { t } = useI18n()
  return (
    <fieldset aria-describedby={error ? 'rev-rating-err' : undefined}>
      <legend className="mb-1 text-sm font-semibold">{t('rev.form.rating')}</legend>
      <div className="flex gap-1 text-terra-600">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className="relative grid size-11 cursor-pointer place-items-center rounded-lg has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-terra-600 hover:bg-soft">
            <input type="radio" name="rev-rating" value={n} checked={value === n} onChange={() => onChange(n)} className="sr-only" />
            <Star size={28} fill={n <= value ? 'currentColor' : 'none'} aria-hidden="true" />
            <span className="sr-only">{t('rev.outOf', { n })}</span>
          </label>
        ))}
      </div>
      {error && <p id="rev-rating-err" className="mt-1 text-sm font-medium text-terra-700">{error}</p>}
    </fieldset>
  )
}

function ReviewForm({ maker, actor, name, existing }: { maker: Maker; actor: Actor; name: string; existing?: Review }) {
  const { t } = useI18n()
  const { notify } = useStore()
  const [rating, setRating] = useState(existing?.rating ?? 0)
  const [text, setText] = useState(existing ? existing.text : '')
  const [errors, setErrors] = useState<{ rating?: string; text?: string }>({})
  const [deleting, setDeleting] = useState(false)

  function submit(e: FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (rating < 1) next.rating = t('rev.err.rating')
    if (cleanReviewText(text, REVIEW_MAX).length < REVIEW_MIN) next.text = t('rev.err.text', { min: REVIEW_MIN })
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const res = postReview(actor, maker.id, { rating, text, authorName: name })
    if (!res.ok) {
      notify(t(res.error === 'invalid' ? 'rev.err.text' : repoErrorKey(res.error), { min: REVIEW_MIN }))
      return
    }
    notify(t(existing ? 'toast.reviewUpdated' : 'toast.reviewPosted'))
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-3 rounded-2xl border border-line bg-white p-4" aria-labelledby="rev-form-h">
      <h3 id="rev-form-h" className="font-display text-lg font-bold">{existing ? t('rev.form.edit') : t('rev.form.title')}</h3>
      {existing?.status === 'hidden' && <p role="status" className="rounded-lg bg-terra-600/10 p-2 text-sm font-semibold text-terra-700">{t('rev.hiddenByMod')}</p>}
      <StarInput value={rating} onChange={setRating} error={errors.rating} />
      <div>
        <label htmlFor="rev-text" className="mb-1 block text-sm font-semibold">{t('rev.form.text')}</label>
        <textarea
          id="rev-text"
          dir="auto"
          rows={4}
          value={text}
          maxLength={REVIEW_MAX}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={!!errors.text}
          aria-describedby={`rev-text-hint${errors.text ? ' rev-text-err' : ''}`}
          className={`${inputCls} py-2`}
        />
        <div id="rev-text-hint" className="mt-1 flex justify-between gap-2 text-xs text-ink-soft">
          <span>{t('rev.form.hint', { min: REVIEW_MIN, max: REVIEW_MAX })}</span>
          <span dir="ltr" aria-live="polite">{text.length}/{REVIEW_MAX}</span>
        </div>
        {errors.text && <p id="rev-text-err" className="mt-1 text-sm font-medium text-terra-700">{errors.text}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="submit" className={btnPrimary}>{existing ? t('rev.form.update') : t('rev.form.submit')}</button>
        {existing && (
          <button type="button" className={btnDanger} onClick={() => setDeleting(true)}>
            <Trash2 size={16} aria-hidden="true" /> {t('rev.form.delete')}
          </button>
        )}
      </div>
      {deleting && existing && (
        <ConfirmDialog
          title={t('rev.deleteTitle')}
          message={t('rev.deleteMsg')}
          confirmLabel={t('common.delete')}
          onClose={() => setDeleting(false)}
          onConfirm={() => {
            const res = deleteReview(actor, existing.id)
            notify(res.ok ? t('toast.reviewDeleted') : t(existing.status === 'hidden' ? 'rev.err.hiddenDelete' : repoErrorKey(res.error)))
          }}
        />
      )}
    </form>
  )
}

/** Reviews section of the maker page: summary, distribution, list and the form (buyers only). */
export function ReviewsSection({ maker }: { maker: Maker }) {
  const { t, displayName } = useI18n()
  const { user } = useAuth()
  const all = useReviews()
  const [expanded, setExpanded] = useState(false)
  const stats = ratingStats(all, maker.id)
  const list = visibleReviewsFor(all, maker.id)
  const shown = expanded ? list : list.slice(0, 5)
  const mine = user ? all.find((r) => r.makerId === maker.id && r.authorId === user.id) : undefined
  const max = Math.max(1, ...stats.distribution)

  return (
    <section aria-labelledby="reviews-h" className="space-y-4">
      <h2 id="reviews-h" className="font-display text-2xl font-bold">{t('rev.title')}</h2>
      {stats.count === 0 ? (
        <p className="text-sm text-ink-soft">{t('rev.noneYet')}</p>
      ) : (
        <div className="grid gap-4 rounded-2xl border border-line bg-white p-4 sm:grid-cols-[auto_1fr] sm:items-center">
          <div className="text-center sm:px-4" role="group" aria-label={t('rev.avg', { avg: stats.average.toFixed(1), count: countLabel(t, stats.count) })}>
            <p className="text-5xl font-bold text-palm-700" aria-hidden="true"><bdi>{stats.average.toFixed(1)}</bdi></p>
            <div className="mt-1 flex justify-center" aria-hidden="true"><StarRating value={stats.average} size={20} /></div>
            <p className="mt-1 text-sm text-ink-soft" aria-hidden="true">{countLabel(t, stats.count)}</p>
          </div>
          <ul aria-label={t('rev.distribution')} className="space-y-1.5">
            {[5, 4, 3, 2, 1].map((n) => (
              <li key={n} className="flex items-center gap-2 text-sm" aria-label={t('rev.bar', { stars: n, n: stats.distribution[n - 1] })}>
                <span className="w-4 text-end" aria-hidden="true"><bdi>{n}</bdi></span>
                <Star size={14} className="shrink-0 text-terra-600" fill="currentColor" aria-hidden="true" />
                <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-soft" aria-hidden="true">
                  <span className="block h-full rounded-full bg-terra-600" style={{ width: `${(stats.distribution[n - 1] / max) * 100}%` }} />
                </span>
                <span className="w-6 text-ink-soft" aria-hidden="true"><bdi>{stats.distribution[n - 1]}</bdi></span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {maker.status === 'approved' &&
        (user?.role === 'customer' ? (
          <ReviewForm key={mine?.id ?? 'new'} maker={maker} actor={{ id: user.id, role: user.role }} name={displayName(user)} existing={mine} />
        ) : (
          <p className="rounded-2xl bg-soft p-4 text-sm">
            {user ? t('rev.notBuyer') : (
              <>
                {t('rev.guest')}{' '}
                <Link to={`/login?next=${encodeURIComponent(`/maker/${maker.id}`)}`} className="-my-3 inline-block py-3 font-semibold text-terra-700 underline">{t('rev.guest.link')}</Link>
              </>
            )}
          </p>
        ))}

      {list.length > 0 && (
        <>
          <ul className="space-y-3">
            {shown.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </ul>
          {list.length > 5 && (
            <button type="button" className={btnOutline} aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
              {expanded ? t('rev.showLess') : t('rev.showMore')}
            </button>
          )}
        </>
      )}
    </section>
  )
}

/** Customer dashboard: the buyer's own reviews with edit (opens the maker page) and delete. */
export function MyReviews({ actor }: { actor: Actor }) {
  const { t, tr } = useI18n()
  const { notify } = useStore()
  const all = useReviews()
  const makers = useMakersMap()
  const mine = all.filter((r) => r.authorId === actor.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const [deleting, setDeleting] = useState<Review | null>(null)
  if (mine.length === 0) return <p className="rounded-xl border border-dashed border-ctrl p-6 text-center text-sm text-ink-soft">{t('dash.customer.reviews.none')}</p>
  return (
    <>
      <ul className="space-y-3">
        {mine.map((r) => (
          <ReviewCard key={r.id} review={r} showMaker makerName={makers[r.makerId] ? tr(makers[r.makerId]) : r.makerId}>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link to={`/maker/${r.makerId}#reviews-h`} className={btnOutline}>{t('common.edit')}</Link>
              <button type="button" className={btnDanger} onClick={() => setDeleting(r)}>
                <Trash2 size={16} aria-hidden="true" /> {t('common.delete')}
              </button>
            </div>
          </ReviewCard>
        ))}
      </ul>
      {deleting && (
        <ConfirmDialog
          title={t('rev.deleteTitle')}
          message={t('rev.deleteMsg')}
          confirmLabel={t('common.delete')}
          onClose={() => setDeleting(null)}
          onConfirm={() => {
            const res = deleteReview(actor, deleting.id)
            notify(res.ok ? t('toast.reviewDeleted') : t(repoErrorKey(res.error)))
          }}
        />
      )}
    </>
  )
}

function useMakersMap(): Record<string, LocalizedText> {
  const { all } = useMakers()
  return Object.fromEntries(all.map((m) => [m.id, m.name]))
}

/** Maker dashboard: reviews of this maker with one reply each. */
export function MakerReviews({ maker, actor }: { maker: Maker; actor: Actor }) {
  const { t } = useI18n()
  const { notify } = useStore()
  const all = useReviews()
  const list = all.filter((r) => r.makerId === maker.id && r.status === 'visible').sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const [replying, setReplying] = useState<string | null>(null)
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  if (list.length === 0) return <p className="rounded-xl border border-dashed border-ctrl p-6 text-center text-sm text-ink-soft">{t('dash.maker.reviews.none')}</p>

  function send(e: FormEvent, id: string) {
    e.preventDefault()
    const res = replyToReview(actor, id, text)
    if (!res.ok) {
      setError(res.error === 'invalid' ? t('rev.reply.invalid') : t(repoErrorKey(res.error)))
      return
    }
    setError('')
    setReplying(null)
    setText('')
    notify(t('toast.replySaved'))
  }

  return (
    <ul className="space-y-3">
      {list.map((r) => (
        <ReviewCard key={r.id} review={r}>
          {!r.reply && (
            <div className="mt-3">
              {replying === r.id ? (
                <form onSubmit={(e) => send(e, r.id)} noValidate className="space-y-2">
                  <label htmlFor={`reply-${r.id}`} className="block text-sm font-semibold">{t('rev.reply.label')}</label>
                  <textarea id={`reply-${r.id}`} dir="auto" rows={3} value={text} maxLength={REPLY_MAX} onChange={(e) => setText(e.target.value)} className={`${inputCls} py-2`} aria-describedby={`reply-hint-${r.id}`} />
                  <p id={`reply-hint-${r.id}`} className="text-xs text-ink-soft">{t('rev.reply.hint')}</p>
                  {error && <p role="alert" className="text-sm font-medium text-terra-700">{error}</p>}
                  <div className="flex gap-2">
                    <button type="submit" className={btnPrimary}>{t('rev.reply.send')}</button>
                    <button type="button" className={btnOutline} onClick={() => { setReplying(null); setError('') }}>{t('common.cancel')}</button>
                  </div>
                </form>
              ) : (
                <button type="button" className={btnOutline} onClick={() => { setReplying(r.id); setText(''); setError('') }}>{t('rev.reply.add')}</button>
              )}
            </div>
          )}
        </ReviewCard>
      ))}
    </ul>
  )
}

/** Admin dashboard: all reviews, filter by maker, hide or show again, delete. */
export function AdminReviews({ actor }: { actor: Actor }) {
  const { t, tr } = useI18n()
  const { notify } = useStore()
  const all = useReviews()
  const makers = useMakersMap()
  const [filter, setFilter] = useState('')
  const [pending, setPending] = useState<{ kind: 'hide' | 'unhide' | 'delete'; review: Review } | null>(null)
  const list = all.filter((r) => !filter || r.makerId === filter).sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  function run() {
    if (!pending) return
    const { kind, review } = pending
    const res = kind === 'delete' ? deleteReview(actor, review.id) : setReviewStatus(actor, review.id, kind === 'hide' ? 'hidden' : 'visible')
    notify(res.ok ? t(kind === 'delete' ? 'toast.reviewDeleted' : kind === 'hide' ? 'toast.reviewHidden' : 'toast.reviewShown') : t(repoErrorKey(res.error)))
  }
  const text = pending
    ? pending.kind === 'delete'
      ? { title: t('rev.deleteTitle'), message: t('rev.deleteMsg'), label: t('common.delete') }
      : pending.kind === 'hide'
        ? { title: t('rev.hideTitle'), message: t('rev.hideMsg'), label: t('rev.hide') }
        : { title: t('rev.unhideTitle'), message: t('rev.unhideMsg'), label: t('rev.unhide') }
    : null

  return (
    <div className="space-y-3">
      <div className="md:w-72">
        <label htmlFor="rev-filter" className="mb-1 block text-sm font-semibold">{t('rev.filterMaker')}</label>
        <select id="rev-filter" value={filter} onChange={(e) => setFilter(e.target.value)} className={inputCls}>
          <option value="">{t('rev.allMakers')}</option>
          {Object.entries(makers).map(([id, name]) => (
            <option key={id} value={id}>{tr(name)}</option>
          ))}
        </select>
      </div>
      {list.length === 0 ? (
        <p className="rounded-xl border border-dashed border-ctrl p-6 text-center text-sm text-ink-soft">{t('rev.none')}</p>
      ) : (
        <ul className="grid gap-3 lg:grid-cols-2">
          {list.map((r) => (
            <ReviewCard key={r.id} review={r} showMaker makerName={makers[r.makerId] ? tr(makers[r.makerId]) : r.makerId}>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={btnOutline} onClick={() => setPending({ kind: r.status === 'visible' ? 'hide' : 'unhide', review: r })}>
                  {r.status === 'visible' ? t('rev.hide') : t('rev.unhide')}
                </button>
                <button type="button" className={btnDanger} onClick={() => setPending({ kind: 'delete', review: r })}>
                  <Trash2 size={16} aria-hidden="true" /> {t('common.delete')}
                </button>
              </div>
            </ReviewCard>
          ))}
        </ul>
      )}
      {pending && text && (
        <ConfirmDialog title={text.title} message={text.message} confirmLabel={text.label} danger={pending.kind !== 'unhide'} onClose={() => setPending(null)} onConfirm={run} />
      )}
    </div>
  )
}
