import type { LocalizedText } from '../types'
import { safeGoogleMapsUrl } from '../lib/maps'

/**
 * Real local places that are only LINKED to their public Google Maps page. They are not Athari makers:
 * no cart, no orders, no Verified badge, no Athari reviews and no photos. Photos, ratings and reviews belong to
 * Google and to the owners, so none of that is copied here. Brand names stay in Latin script in both languages.
 */
export interface LocalOutlet {
  id: string
  /** Brand name as written on Google Maps. */
  name: string
  area: LocalizedText
  /** Address as shown on Google Maps. */
  address: LocalizedText
  /** Share link without tracking parameters. */
  googleMapsUrl: string
  note?: LocalizedText
}

const raw: LocalOutlet[] = [
  {
    id: 'rouie',
    name: 'Rouie',
    area: { en: 'Madinat Zayed', ar: 'مدينة زايد' },
    address: { en: '206 Saif Bin Musa Al Hameli St, Madinat Zayed, Commercial Area, Abu Dhabi', ar: '206 Saif Bin Musa Al Hameli St, Madinat Zayed, Commercial Area, Abu Dhabi' },
    googleMapsUrl: 'https://maps.app.goo.gl/B1sSaupcxJ3SCDfz6',
  },
  {
    id: 'redel-cafe',
    name: 'Redel Cafe',
    area: { en: 'Abu Dhabi', ar: 'أبوظبي' },
    address: { en: 'Unnamed Road, Abu Dhabi', ar: 'طريق غير مسمّى، أبوظبي' },
    googleMapsUrl: 'https://maps.app.goo.gl/1e2a2dFpUpSgdkfK9',
    note: { en: 'Google Maps shows no street name for this place. Open the map to see its position.', ar: 'لا تعرض خرائط Google اسم شارع لهذا المكان. افتح الخريطة لمعرفة موقعه.' },
  },
]

// Only links that pass the same strict allowlist as maker listing links are kept.
export const outlets: LocalOutlet[] = raw.flatMap((o) => {
  const url = safeGoogleMapsUrl(o.googleMapsUrl)
  return url ? [{ ...o, googleMapsUrl: url }] : []
})
