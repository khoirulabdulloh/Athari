import type { LocalizedText } from '../types'
import { assetUrl } from '../config'

/** A visitable place that is not a maker. Names are public place names; no coordinates are stored, the map link searches by name. */
export interface Place {
  id: string
  name: LocalizedText
  /** One neutral sentence about what the visitor sees. No history, hours or fees are claimed. */
  blurb: LocalizedText
  /** File name in public/images/places/. Places without a photo show an icon. */
  photo?: string
  photoCredit?: LocalizedText
  /** Text for the Google Maps search link. */
  mapsQuery: string
}

const supplied: LocalizedText = {
  en: 'Photo supplied by the project team; the original photographer was not recorded.',
  ar: 'الصورة مقدّمة من فريق المشروع، ولم يُسجَّل اسم المصوّر الأصلي.',
}

export const places: Place[] = [
  {
    id: 'liwa-sign',
    name: { en: 'LIWA sign', ar: 'لوحة ليوا' },
    blurb: { en: 'Giant white LIWA letters, a popular photo stop at sunset.', ar: 'حروف «ليوا» البيضاء الضخمة، محطة تصوير محبوبة عند الغروب.' },
    photo: 'liwa-sign.jpg',
    photoCredit: supplied,
    mapsQuery: 'LIWA sign Liwa Abu Dhabi',
  },
  {
    id: 'al-dhafra-fort',
    name: { en: 'Al Dhafra Fort', ar: 'حصن الظفرة' },
    blurb: { en: 'A fort with crenellated walls and a tower, lit up in the evening.', ar: 'حصن بأسوار مسنّنة وبرج، تُضاء واجهته مساءً.' },
    photo: 'al-dhafra-fort.jpg',
    photoCredit: supplied,
    mapsQuery: 'Al Dhafra Fort Abu Dhabi',
  },
  {
    id: 'mezairaa-fort',
    name: { en: 'Mezaira\u2019a Fort', ar: 'حصن مزيرع' },
    blurb: { en: 'A sand-coloured fort with two round towers and a gate.', ar: 'حصن بلون الرمل ببرجين دائريين وبوابة.' },
    photo: 'mezairaa-fort.jpg',
    photoCredit: supplied,
    mapsQuery: 'Mezaira\u2019a Fort Abu Dhabi',
  },
  {
    id: 'liwa-oasis-viewpoint',
    name: { en: 'Liwa oasis viewpoint', ar: 'إطلالة واحة ليوا' },
    blurb: { en: 'Sunset over the Empty Quarter dunes.', ar: 'غروب الشمس فوق كثبان الربع الخالي.' },
    mapsQuery: 'Liwa Oasis viewpoint Abu Dhabi',
  },
  {
    id: 'madinat-zayed-souq',
    name: { en: 'Madinat Zayed souq', ar: 'سوق مدينة زايد' },
    blurb: { en: 'Coffee and local shops.', ar: 'قهوة ومحلات محلية.' },
    mapsQuery: 'Madinat Zayed souq Abu Dhabi',
  },
  {
    id: 'ruwais-corniche',
    name: { en: 'Ruwais corniche', ar: 'كورنيش الرويس' },
    blurb: { en: 'Lunch and a seaside walk.', ar: 'غداء ونزهة على البحر.' },
    mapsQuery: 'Ruwais corniche Abu Dhabi',
  },
]

export const getPlace = (id: string): Place | undefined => places.find((p) => p.id === id)
export const placePhotoUrl = (file: string): string => assetUrl(`images/places/${file}`)
