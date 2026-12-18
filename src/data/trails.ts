import type { Trail } from '../types'
import { outlets } from './outlets'

const rouie = outlets[0]

// Sample routes for demo purposes. Drive times are rough estimates, not navigation advice.
export const trails: Trail[] = [
  {
    id: 'liwa-honey-dunes',
    title: { en: 'Liwa Honey & Dunes Loop', ar: 'جولة العسل والكثبان في ليوا' },
    driveTime: { en: 'About 1.5 h loop', ar: 'نحو ساعة ونصف للجولة' },
    bestSeason: { en: 'Oct to Mar', ar: 'من أكتوبر إلى مارس' },
    description: {
      en: 'Meet the beekeeper, walk among the oasis palms and watch the dunes at golden hour.',
      ar: 'قابل النحّال، وتجوّل بين نخيل الواحة، وشاهد الكثبان في الساعة الذهبية.',
    },
    stops: [
      { kind: 'maker', makerId: 'sidr-honey-liwa', note: { en: 'Apiary visit and honey tasting', ar: 'زيارة المنحل وتذوّق العسل' } },
      { kind: 'place', name: { en: 'Liwa oasis viewpoint', ar: 'إطلالة واحة ليوا' }, note: { en: 'Sunset over the Empty Quarter dunes', ar: 'غروب الشمس فوق كثبان الربع الخالي' } },
      { kind: 'maker', makerId: 'khalas-dates-mezaira', note: { en: 'Date grove stop on the way back', ar: 'محطة في بستان التمر في طريق العودة' } },
    ],
  },
  {
    id: 'date-farm-circuit',
    title: { en: 'Date Farm Circuit', ar: 'جولة مزارع التمور' },
    driveTime: { en: 'About 2 h with stops', ar: 'نحو ساعتين مع التوقفات' },
    bestSeason: { en: 'Jun to Sep (harvest)', ar: 'من يونيو إلى سبتمبر (موسم القطاف)' },
    description: {
      en: 'Follow the harvest through family groves and see how dates are picked and packed.',
      ar: 'تابع موسم القطاف بين بساتين العائلات وشاهد كيف تُقطف التمور وتُعبَّأ.',
    },
    stops: [
      { kind: 'maker', makerId: 'khalas-dates-mezaira', note: { en: 'Pick and taste rutab dates', ar: 'اقطف الرطب وتذوّقه' } },
      { kind: 'place', name: { en: 'Mezaira\u2019a heritage fort', ar: 'حصن مزيرع التراثي' }, note: { en: 'Short cultural stop', ar: 'محطة ثقافية قصيرة' } },
      { kind: 'maker', makerId: 'palm-craft-ghayathi', note: { en: 'Palm-frond weaving demo', ar: 'عرض لنسج سعف النخيل' } },
    ],
  },
  {
    id: 'heritage-crafts-trail',
    title: { en: 'Heritage Crafts Trail', ar: 'مسار الحِرف التراثية' },
    driveTime: { en: 'About 2.5 h', ar: 'نحو ساعتين ونصف' },
    bestSeason: { en: 'Nov to Mar', ar: 'من نوفمبر إلى مارس' },
    description: {
      en: 'From sadu looms to home kitchens, meet the people keeping Al Dhafra traditions alive.',
      ar: 'من أنوال السدو إلى المطابخ المنزلية، تعرّف على من يُبقون تقاليد الظفرة حيّة.',
    },
    stops: [
      { kind: 'maker', makerId: 'sadu-weaving-madinat-zayed', note: { en: 'Watch sadu weaving', ar: 'شاهد نسج السدو' } },
      { kind: 'place', name: { en: 'Madinat Zayed souq', ar: 'سوق مدينة زايد' }, note: { en: 'Coffee and local shops', ar: 'قهوة ومحلات محلية' } },
      ...(rouie ? [{ kind: 'place' as const, name: { en: rouie.name, ar: rouie.name }, note: { en: 'Local stop in Madinat Zayed, listed from Google Maps', ar: 'محطة محلية في مدينة زايد، مدرجة من خرائط Google' }, mapsUrl: rouie.googleMapsUrl }] : []),
      { kind: 'maker', makerId: 'regag-bread-sila', note: { en: 'Regag cooking and spice stop', ar: 'محطة لطهي الرقاق والبهارات' } },
    ],
  },
  {
    id: 'coastal-flavours',
    title: { en: 'Coastal Flavours Drive', ar: 'رحلة النكهات الساحلية' },
    driveTime: { en: 'About 3 h round trip', ar: 'نحو 3 ساعات ذهابًا وإيابًا' },
    bestSeason: { en: 'Nov to Apr', ar: 'من نوفمبر إلى أبريل' },
    description: {
      en: 'A coastal day out from Ghayathi to Ruwais with pickles, spices and sea air.',
      ar: 'يوم ساحلي من غياثي إلى الرويس بين المخللات والبهارات ونسيم البحر.',
    },
    stops: [
      { kind: 'maker', makerId: 'palm-craft-ghayathi', note: { en: 'Morning basket-weaving stop', ar: 'محطة صباحية لنسج السلال' } },
      { kind: 'maker', makerId: 'ruwais-fish-pickle', note: { en: 'Pantry visit and pickle tasting', ar: 'زيارة المؤونة وتذوّق المخللات' } },
      { kind: 'place', name: { en: 'Ruwais corniche', ar: 'كورنيش الرويس' }, note: { en: 'Lunch and a seaside walk', ar: 'غداء ونزهة على البحر' } },
    ],
  },
]
