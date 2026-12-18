import type { Review } from '../types'

// FICTIONAL sample reviews written for the demo. The reviewers do not exist and none of these are real customer opinions.

interface Seed {
  maker: string
  n: string
  nameEn: string
  nameAr: string
  rating: number
  date: string
  en: string
  ar: string
  reply?: { en: string; ar: string; date: string }
}

const seeds: Seed[] = [
  { maker: 'sidr-honey-liwa', n: '1', nameEn: 'Huda (sample)', nameAr: 'هدى (عيّنة)', rating: 5, date: '2026-02-14',
    en: 'The sidr honey is dark and a little buttery, exactly as the story says. We finished the 250 g jar in a week and ordered the 500 g one for the family.',
    ar: 'عسل السدر داكن وبقوام كريمي خفيف تمامًا كما تقول القصة. أنهينا برطمان 250 غ خلال أسبوع وطلبنا حجم 500 غ للعائلة.',
    reply: { en: 'Thank you Huda! The autumn bloom was generous this year.', ar: 'شكرًا لك يا هدى! كان إزهار الخريف سخيًّا هذا العام.', date: '2026-02-16' } },
  { maker: 'sidr-honey-liwa', n: '2', nameEn: 'Omar (sample)', nameAr: 'عمر (عيّنة)', rating: 5, date: '2026-03-02',
    en: 'The honeycomb was cut fresh and arrived well packed. Lovely with warm bread.', ar: 'قُطعت أقراص العسل طازجة ووصلت مغلّفة جيدًا. رائعة مع الخبز الدافئ.' },
  { maker: 'sidr-honey-liwa', n: '3', nameEn: 'Mariam (sample)', nameAr: 'مريم (عيّنة)', rating: 4, date: '2026-03-20',
    en: 'Very good honey. I would have liked a smaller 100 g jar to give as a gift.', ar: 'عسل ممتاز جدًا. كنت أتمنى لو توفّر برطمان أصغر بحجم 100 غ للإهداء.' },
  { maker: 'sidr-honey-liwa', n: '4', nameEn: 'Khalid (sample)', nameAr: 'خالد (عيّنة)', rating: 3, date: '2026-04-05',
    en: 'Tasty, but delivery took longer than I expected. The honey itself is good.', ar: 'طعمه لذيذ لكن التوصيل استغرق أطول مما توقعت. العسل نفسه جيد.' },

  { maker: 'khalas-dates-mezaira', n: '1', nameEn: 'Aisha (sample)', nameAr: 'عائشة (عيّنة)', rating: 5, date: '2026-01-28',
    en: 'Soft, caramel-like Khalas dates. The 1 kg box disappeared during a family gathering.', ar: 'تمر خلاص طري بنكهة الكراميل. اختفت علبة الكيلو في جلسة عائلية واحدة.' },
  { maker: 'khalas-dates-mezaira', n: '2', nameEn: 'Rashid (sample)', nameAr: 'راشد (عيّنة)', rating: 5, date: '2026-02-19',
    en: 'The date syrup is wonderful on yoghurt and pancakes. Not too sweet.', ar: 'دبس التمر رائع مع الزبادي والفطائر، وليس مفرط الحلاوة.',
    reply: { en: 'Glad you liked it. We press the syrup in small batches after harvest.', ar: 'يسعدنا أنه أعجبك. نعصر الدبس على دفعات صغيرة بعد القطاف.', date: '2026-02-20' } },
  { maker: 'khalas-dates-mezaira', n: '3', nameEn: 'Fatima (sample)', nameAr: 'فاطمة (عيّنة)', rating: 4, date: '2026-03-11',
    en: 'Fresh and clean dates, nicely sorted. A bit pricey, but you can taste the care.', ar: 'تمر طازج ونظيف ومفروز بعناية. السعر مرتفع قليلًا لكن العناية واضحة في الطعم.' },
  { maker: 'khalas-dates-mezaira', n: '4', nameEn: 'Yousef (sample)', nameAr: 'يوسف (عيّنة)', rating: 4, date: '2026-04-01',
    en: 'Bought them as a gift for colleagues and everyone asked where they came from.', ar: 'اشتريتها هدية للزملاء وسأل الجميع عن مصدرها.' },

  { maker: 'sadu-weaving-madinat-zayed', n: '1', nameEn: 'Noura (sample)', nameAr: 'نورة (عيّنة)', rating: 5, date: '2026-02-03',
    en: 'The Sadu table runner is tightly woven and the red and black pattern looks great on our dining table.', ar: 'مفرش السدو محكم النسج ونقشه الأحمر والأسود جميل جدًا على طاولة الطعام.',
    reply: { en: 'Thank you Noura. Each pattern is woven by hand on the loom, so no two are identical.', ar: 'شكرًا يا نورة. كل نقش يُنسج يدويًّا على النول، فلا يتطابق اثنان منها.', date: '2026-02-05' } },
  { maker: 'sadu-weaving-madinat-zayed', n: '2', nameEn: 'Sultan (sample)', nameAr: 'سلطان (عيّنة)', rating: 5, date: '2026-03-08',
    en: 'The woven bookmark is a small, perfect souvenir. I ordered five.', ar: 'الفاصل المنسوج تذكار صغير ومثالي. طلبت خمسة منه.' },
  { maker: 'sadu-weaving-madinat-zayed', n: '3', nameEn: 'Latifa (sample)', nameAr: 'لطيفة (عيّنة)', rating: 4, date: '2026-03-27',
    en: 'The cushion cover is beautiful and sturdy. The colours were slightly deeper than in the photo.', ar: 'غطاء الوسادة جميل ومتين. الألوان أغمق قليلًا مما ظهر في الصورة.' },
  { maker: 'sadu-weaving-madinat-zayed', n: '4', nameEn: 'Hamdan (sample)', nameAr: 'حمدان (عيّنة)', rating: 4, date: '2026-04-12',
    en: 'Good craftsmanship and friendly communication about the order.', ar: 'صناعة متقنة وتواصل ودود بخصوص الطلب.' },

  { maker: 'palm-craft-ghayathi', n: '1', nameEn: 'Reem (sample)', nameAr: 'ريم (عيّنة)', rating: 5, date: '2026-02-22',
    en: 'The khoos basket is strong and smells of fresh palm. We use it for bread every day.', ar: 'سلة الخوص قوية ورائحتها رائحة سعف طازج. نستخدمها للخبز كل يوم.' },
  { maker: 'palm-craft-ghayathi', n: '2', nameEn: 'Mansour (sample)', nameAr: 'منصور (عيّنة)', rating: 4, date: '2026-03-15',
    en: 'The hand fan is light and well made, a nice gift for visitors from abroad.', ar: 'المهفّة خفيفة ومتقنة الصنع، وهي هدية جميلة للضيوف من الخارج.' },
  { maker: 'palm-craft-ghayathi', n: '3', nameEn: 'Shamsa (sample)', nameAr: 'شمسة (عيّنة)', rating: 3, date: '2026-04-09',
    en: 'The serving trays are lovely but a little smaller than I imagined. Check the size first.', ar: 'الصواني جميلة لكنها أصغر قليلًا مما تخيّلت. تأكدوا من المقاس أولًا.' },

  { maker: 'regag-bread-sila', n: '1', nameEn: 'Maitha (sample)', nameAr: 'ميثاء (عيّنة)', rating: 5, date: '2026-02-09',
    en: 'The bzar blend smells just like my grandmother\u2019s kitchen. The balaleet kit made breakfast easy.', ar: 'خلطة البزار تفوح برائحة مطبخ جدتي. وطقم البلاليط جعل الفطور سهلًا.' },
  { maker: 'regag-bread-sila', n: '2', nameEn: 'Saeed (sample)', nameAr: 'سعيد (عيّنة)', rating: 4, date: '2026-03-30',
    en: 'The regag flour mix works well. Our first batches were thick, then we got the hang of it.', ar: 'خلطة دقيق الرقاق ممتازة. كانت أولى محاولاتنا سميكة ثم أتقنّاها.' },

  { maker: 'ruwais-fish-pickle', n: '1', nameEn: 'Hessa (sample)', nameAr: 'حصة (عيّنة)', rating: 5, date: '2026-02-27',
    en: 'The mango pickle has a good bite and a proper coastal kick. Great with rice.', ar: 'مخلل المانجو منعش وحارّ بنكهة ساحلية أصيلة. رائع مع الأرز.' },
  { maker: 'ruwais-fish-pickle', n: '2', nameEn: 'Abdullah (sample)', nameAr: 'عبدالله (عيّنة)', rating: 4, date: '2026-03-24',
    en: 'The dried limes were fragrant and perfectly dry. The Karak spice is lovely.', ar: 'الليمون المجفف عطِر وجافّ كما ينبغي، وبهارات الكرك رائعة.' },
  { maker: 'ruwais-fish-pickle', n: '3', nameEn: 'Salma (sample)', nameAr: 'سلمى (عيّنة)', rating: 4, date: '2026-04-14',
    en: 'Good pantry staples, well packed. Will order the tea spice again.', ar: 'مؤن ممتازة ومغلّفة جيدًا. سأعيد طلب بهارات الشاي.' },
]

export const seedReviews: Review[] = seeds.map((s) => ({
  id: `seed-${s.maker}-${s.n}`,
  makerId: s.maker,
  authorId: 'seed',
  authorName: s.nameEn,
  authorNameAr: s.nameAr,
  rating: s.rating,
  text: s.en,
  translations: { en: s.en, ar: s.ar },
  createdAt: `${s.date}T10:00:00.000Z`,
  verifiedOrder: false,
  status: 'visible',
  ...(s.reply ? { reply: { text: s.reply.en, createdAt: `${s.reply.date}T10:00:00.000Z`, translations: { en: s.reply.en, ar: s.reply.ar } } } : {}),
}))
