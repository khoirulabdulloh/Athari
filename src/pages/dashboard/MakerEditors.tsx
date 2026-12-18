import { useState } from 'react'
import type { FormEvent } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { categories } from '../../data/makers'
import { repoErrorKey } from '../../data/errors'
import { deleteProduct, saveProduct, updateMakerLocation, updateMakerProfile } from '../../data/repository'
import type { Actor } from '../../data/repository'
import { useI18n } from '../../i18n'
import { parseCoord, isLat, isLng, safeGoogleMapsUrl } from '../../lib/maps'
import { LIMITS } from '../../lib/validate'
import { useStore } from '../../store'
import type { Category, LocalizedText, Maker, Product } from '../../types'
import ConfirmDialog from '../../components/ConfirmDialog'
import { BiField, SelectField, TextField, btnDanger, btnOutline, btnPrimary } from '../../components/forms'

const join = (paras: LocalizedText[], lang: 'en' | 'ar') => paras.map((p) => p[lang]).join('\n\n')

export function ProfileEditor({ maker, actor }: { maker: Maker; actor: Actor }) {
  const { t, tr } = useI18n()
  const { notify } = useStore()
  const [name, setName] = useState(maker.name)
  const [tagline, setTagline] = useState(maker.tagline)
  const [area, setArea] = useState(maker.area)
  const [story, setStory] = useState<LocalizedText>({ en: join(maker.story, 'en'), ar: join(maker.story, 'ar') })
  const [category, setCategory] = useState<Category>(maker.category)
  const [error, setError] = useState('')

  function submit(e: FormEvent) {
    e.preventDefault()
    const res = updateMakerProfile(actor, maker.id, { name, tagline, area, story, category })
    if (!res.ok) {
      setError(res.error === 'invalid' ? t('dash.maker.profile.invalid') : t(repoErrorKey(res.error)))
      return
    }
    setError('')
    notify(t('toast.profileSaved'))
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-line bg-white p-4">
      <BiField id="p-name" label={t('dash.maker.f.name')} value={name} onChange={setName} maxLength={LIMITS.name} />
      <BiField id="p-tagline" label={t('dash.maker.f.tagline')} value={tagline} onChange={setTagline} maxLength={LIMITS.short} />
      <BiField id="p-area" label={t('join.f.area')} value={area} onChange={setArea} maxLength={LIMITS.name} />
      <BiField id="p-story" label={t('dash.maker.f.story')} value={story} onChange={setStory} rows={6} maxLength={LIMITS.long} hint={t('dash.maker.f.storyHint')} />
      <SelectField id="p-cat" label={t('join.f.category')} value={category} onChange={(v) => setCategory(v as Category)}>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{tr(c.label)}</option>
        ))}
      </SelectField>
      {error && <p role="alert" className="rounded-xl bg-terra-600/10 p-3 text-sm font-semibold text-terra-700">{error}</p>}
      <button type="submit" className={btnPrimary}>{t('common.save')}</button>
    </form>
  )
}

const emptyText: LocalizedText = { en: '', ar: '' }

function ProductForm({ maker, actor, product, onDone }: { maker: Maker; actor: Actor; product: Product | null; onDone: () => void }) {
  const { t } = useI18n()
  const { notify } = useStore()
  const [name, setName] = useState(product?.name ?? emptyText)
  const [unit, setUnit] = useState(product?.unit ?? emptyText)
  const [description, setDescription] = useState(product?.description ?? emptyText)
  const [price, setPrice] = useState(product ? String(product.priceAed) : '')
  const [errors, setErrors] = useState<{ name?: string; unit?: string; price?: string }>({})

  function submit(e: FormEvent) {
    e.preventDefault()
    const priceNum = Number(price)
    const next: typeof errors = {}
    if ((name.en + name.ar).trim().length < 2) next.name = t('dash.maker.product.errName')
    if ((unit.en + unit.ar).trim().length < 1) next.unit = t('dash.maker.product.errUnit')
    if (!(priceNum > 0) || priceNum > 100000) next.price = t('dash.maker.product.errPrice')
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const res = saveProduct(actor, maker.id, product?.id ?? null, { name, unit, description, priceAed: priceNum })
    if (!res.ok) {
      notify(t(repoErrorKey(res.error)))
      return
    }
    notify(t('toast.productSaved'))
    onDone()
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border-2 border-palm-600 bg-white p-4">
      <h3 className="font-display text-lg font-bold">{product ? t('dash.maker.product.edit') : t('dash.maker.product.add')}</h3>
      <BiField id="pr-name" label={t('dash.maker.product.name')} value={name} onChange={setName} maxLength={LIMITS.name} error={errors.name} />
      <BiField id="pr-unit" label={t('dash.maker.product.unit')} value={unit} onChange={setUnit} maxLength={LIMITS.name} error={errors.unit} />
      <BiField id="pr-desc" label={t('dash.maker.product.description')} value={description} onChange={setDescription} maxLength={LIMITS.short} />
      <TextField id="pr-price" label={t('dash.maker.product.price')} type="number" inputMode="decimal" ltrValue value={price} onChange={setPrice} error={errors.price} />
      <div className="flex gap-2">
        <button type="submit" className={btnPrimary}>{t('common.save')}</button>
        <button type="button" onClick={onDone} className={btnOutline}>{t('common.cancel')}</button>
      </div>
    </form>
  )
}

export function ProductsEditor({ maker, actor }: { maker: Maker; actor: Actor }) {
  const { t, tr, formatPrice } = useI18n()
  const { notify } = useStore()
  const [editing, setEditing] = useState<Product | 'new' | null>(null)
  const [deleting, setDeleting] = useState<Product | null>(null)

  return (
    <div className="space-y-4">
      {editing === null && (
        <button type="button" onClick={() => setEditing('new')} className={btnPrimary}>
          <Plus size={18} aria-hidden="true" /> {t('dash.maker.product.add')}
        </button>
      )}
      {editing !== null && <ProductForm key={editing === 'new' ? 'new' : editing.id} maker={maker} actor={actor} product={editing === 'new' ? null : editing} onDone={() => setEditing(null)} />}

      {maker.products.length === 0 ? (
        <p className="rounded-xl border border-dashed border-ctrl p-6 text-center text-sm text-ink-soft">{t('dash.maker.product.none')}</p>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {maker.products.map((p) => (
            <li key={p.id} className="rounded-2xl border border-line bg-white p-4">
              <div className="flex justify-between gap-3">
                <div>
                  <p className="font-semibold">{tr(p.name)}</p>
                  <p className="text-xs text-ink-soft">{tr(p.unit)}</p>
                  <p className="mt-1 text-sm text-ink-soft">{tr(p.description)}</p>
                </div>
                <p className="whitespace-nowrap font-bold text-palm-800">{formatPrice(p.priceAed)}</p>
              </div>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => setEditing(p)} className={btnOutline} aria-label={`${t('common.edit')}: ${tr(p.name)}`}>
                  <Pencil size={16} aria-hidden="true" /> {t('common.edit')}
                </button>
                <button type="button" onClick={() => setDeleting(p)} className={btnDanger} aria-label={`${t('common.delete')}: ${tr(p.name)}`}>
                  <Trash2 size={16} aria-hidden="true" /> {t('common.delete')}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {deleting && (
        <ConfirmDialog
          title={t('dash.maker.product.deleteTitle')}
          message={t('dash.maker.product.deleteMsg', { name: tr(deleting.name) })}
          confirmLabel={t('common.delete')}
          onClose={() => setDeleting(null)}
          onConfirm={() => {
            const res = deleteProduct(actor, maker.id, deleting.id)
            notify(res.ok ? t('toast.productDeleted') : t(repoErrorKey(res.error)))
          }}
        />
      )}
    </div>
  )
}

export function LocationEditor({ maker, actor }: { maker: Maker; actor: Actor }) {
  const { t } = useI18n()
  const { notify } = useStore()
  const loc = maker.location
  const [address, setAddress] = useState<LocalizedText>(loc?.address ?? { en: '', ar: '' })
  const [lat, setLat] = useState(loc ? String(loc.lat) : '')
  const [lng, setLng] = useState(loc ? String(loc.lng) : '')
  const [approximate, setApproximate] = useState(loc?.approximate ?? false)
  const [link, setLink] = useState(maker.googleMapsUrl ?? '')
  const [errors, setErrors] = useState<{ lat?: string; lng?: string; link?: string }>({})

  function submit(e: FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    const hasLat = lat.trim() !== ''
    const hasLng = lng.trim() !== ''
    const la = hasLat ? parseCoord(lat) : null
    const ln = hasLng ? parseCoord(lng) : null
    if (hasLat !== hasLng) next.lat = t('dash.maker.loc.errPair')
    else if (hasLat) {
      if (!isLat(la)) next.lat = t('dash.maker.loc.errLat')
      if (!isLng(ln)) next.lng = t('dash.maker.loc.errLng')
    }
    if (link.trim() !== '' && safeGoogleMapsUrl(link) === null) next.link = t('dash.maker.loc.errLink')
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const res = updateMakerLocation(actor, maker.id, { lat: la ?? null, lng: ln ?? null, address, approximate, googleMapsUrl: link })
    notify(res.ok ? t('toast.locationSaved') : t(repoErrorKey(res.error)))
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-line bg-white p-4">
      <BiField id="loc-address" label={t('dash.maker.loc.address')} value={address} onChange={setAddress} maxLength={LIMITS.short} />
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField id="loc-lat" label={t('dash.maker.loc.lat')} value={lat} onChange={setLat} inputMode="decimal" ltrValue autoComplete="off" error={errors.lat} placeholder="23.652" />
        <TextField id="loc-lng" label={t('dash.maker.loc.lng')} value={lng} onChange={setLng} inputMode="decimal" ltrValue autoComplete="off" error={errors.lng} placeholder="53.654" />
      </div>
      <label className="flex min-h-11 items-center gap-3 text-sm font-semibold">
        <input type="checkbox" checked={approximate} onChange={(e) => setApproximate(e.target.checked)} className="size-5 accent-palm-700" />
        {t('dash.maker.loc.approx')}
      </label>
      <TextField id="loc-link" label={t('dash.maker.loc.link')} value={link} onChange={setLink} type="url" ltrValue autoComplete="off" maxLength={500} error={errors.link} placeholder="https://maps.app.goo.gl/..." />
      <p className="text-xs text-ink-soft">{t('dash.maker.loc.help')}</p>
      <button type="submit" className={btnPrimary}>{t('common.save')}</button>
    </form>
  )
}
