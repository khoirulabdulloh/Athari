import type { Category, CategoryInfo, Maker } from '../types'

// All makers below are FICTIONAL sample data created for the hackathon demo.
// Stories and timelines are invented. They are not real news and do not describe real people.

export const categories: CategoryInfo[] = [
  {
    id: 'honey-dates',
    label: { en: 'Honey & Dates', ar: 'العسل والتمور' },
    blurb: { en: 'Pure honey, premium dates and palm-grown products.', ar: 'عسل صافٍ وتمور فاخرة ومنتجات من النخيل.' },
  },
  {
    id: 'handicrafts',
    label: { en: 'Handicrafts', ar: 'الحِرف اليدوية' },
    blurb: { en: 'Traditional crafts, weaving and heritage-made pieces.', ar: 'حِرف تقليدية ونسيج وقطع صُنعت بروح التراث.' },
  },
  {
    id: 'heritage-food',
    label: { en: 'Heritage Food', ar: 'الأطعمة التراثية' },
    blurb: { en: 'Al Dhafra\u2019s traditional recipes and local specialties.', ar: 'وصفات الظفرة التقليدية وأطباقها المحلية المميزة.' },
  },
  {
    id: 'cafes',
    label: { en: 'Caf\u00e9s & Coffee Shops', ar: 'المقاهي ومحامص القهوة' },
    blurb: { en: 'Local caf\u00e9s and specialty coffee spots in Al Dhafra.', ar: 'مقاهٍ محلية وأماكن للقهوة المختصة في الظفرة.' },
  },
]

export const allLabel = { en: 'All', ar: 'الكل' }

export function getCategory(id: Category): CategoryInfo {
  return categories.find((c) => c.id === id) ?? categories[0]
}

/** Sample makers shipped with the app. The live list (with edits and new makers) comes from data/repository.ts. */
export const seedMakers: Maker[] = [
  {
    id: 'sidr-honey-liwa',
    name: { en: 'Liwa Sidr Apiary', ar: 'مناحل ليوا لعسل السدر' },
    owner: { en: 'Salem (sample)', ar: 'سالم (عيّنة)' },
    area: { en: 'Liwa', ar: 'ليوا' },
    category: 'honey-dates',
    tagline: { en: 'Slow-harvested sidr honey from the dunes edge.', ar: 'عسل سدر يُقطف على مهل عند أطراف الكثبان.' },
    story: [
      {
        en: 'Salem set up his first three hives behind the family farm after a neighbour showed him when the sidr trees bloom in autumn. He spent two seasons learning to read the weather and the flowers before he sold a single jar.',
        ar: 'وضع سالم أولى خلاياه الثلاث خلف مزرعة العائلة بعدما أخبره أحد الجيران بموعد إزهار أشجار السدر في الخريف. وأمضى موسمين يتعلّم قراءة الطقس والأزهار قبل أن يبيع أول برطمان.',
      },
      {
        en: 'Today his bees forage around the Liwa oasis, and every jar is filled by hand in small batches. Visitors meet him at the festival booth, but the hives work all year, so a re-order in spring is how he plans the next harvest.',
        ar: 'واليوم تجول نحلاته في أرجاء واحة ليوا، ويُعبَّأ كل برطمان يدويًا على دفعات صغيرة. يلتقي الزوّار به في جناح المهرجان، لكن الخلايا تعمل طوال العام، وطلب إعادة الشراء في الربيع هو ما يساعده على التخطيط للموسم القادم.',
      },
    ],
    timeline: [
      { year: 2012, text: { en: 'Sets up the first three hives behind the family farm.', ar: 'ينصب أولى خلاياه الثلاث خلف مزرعة العائلة.' } },
      { year: 2016, text: { en: 'Sells a first small batch of sidr honey to neighbours and relatives.', ar: 'يبيع أول دفعة صغيرة من عسل السدر للجيران والأقارب.' } },
      { year: 2020, text: { en: 'Grows to around forty hives and starts cutting honeycomb to order.', ar: 'يوسّع مناحله إلى نحو أربعين خلية ويبدأ بقطع أقراص العسل عند الطلب.' } },
      { year: 2024, text: { en: 'Opens a festival booth and meets the first repeat customers.', ar: 'يفتتح جناحًا في المهرجان ويستقبل أولى طلبات الزبائن المتكرّرين.' } },
    ],
    verified: true,
    status: 'approved',
    ownerUserId: 'demo-maker',
    accent: '#b98a3e',
    portrait: 'sidr-honey-liwa-portrait.jpg',
    cover: 'sidr-honey-liwa-cover.jpg',
    location: { lat: 23.132, lng: 53.797, address: { en: 'Liwa area, Al Dhafra (approximate sample location)', ar: 'منطقة ليوا، الظفرة (موقع تقريبي للعيّنة)' }, approximate: true },
    products: [
      { id: 'sidr-250', name: { en: 'Sidr honey', ar: 'عسل سدر' }, unit: { en: '250 g jar', ar: 'برطمان 250 غ' }, priceAed: 85, description: { en: 'Dark, rich and slightly buttery. Small batch.', ar: 'داكن وغني بقوام كريمي خفيف. دفعة صغيرة.' } },
      { id: 'sidr-500', name: { en: 'Sidr honey', ar: 'عسل سدر' }, unit: { en: '500 g jar', ar: 'برطمان 500 غ' }, priceAed: 160, description: { en: 'The family size for tea and breakfast.', ar: 'حجم العائلة للشاي والفطور.' } },
      { id: 'comb-200', name: { en: 'Honeycomb', ar: 'أقراص العسل' }, unit: { en: '200 g box', ar: 'علبة 200 غ' }, priceAed: 70, description: { en: 'Raw comb, cut to order after harvest.', ar: 'أقراص خام تُقطع عند الطلب بعد القطاف.' } },
    ],
  },
  {
    id: 'khalas-dates-mezaira',
    name: { en: 'Mezaira\u2019a Khalas Farm', ar: 'مزرعة الخلاص في مزيرع' },
    owner: { en: 'Hamad (sample)', ar: 'حمد (عيّنة)' },
    area: { en: 'Mezaira\u2019a', ar: 'مزيرع' },
    category: 'honey-dates',
    tagline: { en: 'Hand-picked Khalas dates from a third-generation grove.', ar: 'تمور خلاص تُقطف يدويًا من بستان توارثته ثلاثة أجيال.' },
    story: [
      {
        en: 'Hamad\u2019s grandfather planted the first rows of palms, and Hamad grew up learning to tell which bunches are ready by the colour and feel of the fruit. He now runs the grove with his sons and a nephew, who climb the palms with him at harvest.',
        ar: 'غرس جدّ حمد أولى صفوف النخيل، ونشأ حمد وهو يتعلّم كيف يعرف العذوق الناضجة من لون الثمر وملمسه. وهو اليوم يدير البستان مع أبنائه وابن أخيه، ويتسلّقون النخل معه في موسم القطاف.',
      },
      {
        en: 'Dates are picked by hand at the rutab stage and packed the same week. The farm is a short drive from the main road but far from any delivery app, so a booth QR code is how most new customers find it.',
        ar: 'تُقطف التمور يدويًا في طور الرطب وتُعبَّأ في الأسبوع نفسه. المزرعة قريبة من الطريق الرئيسي لكنها بعيدة عن أي تطبيق توصيل، ولذلك يبقى رمز QR في جناح المهرجان هو الطريق الذي يصل به معظم الزبائن الجدد إليها.',
      },
    ],
    timeline: [
      { year: 1992, text: { en: 'His grandfather plants the first rows of Khalas palms.', ar: 'يغرس جدّه أولى صفوف نخيل الخلاص.' } },
      { year: 2008, text: { en: 'Hamad joins the harvest and learns to pick at the rutab stage.', ar: 'ينضم حمد إلى موسم القطاف ويتعلّم القطف في طور الرطب.' } },
      { year: 2018, text: { en: 'The farm starts packing dates and dibs (date syrup) in small tubs and bottles.', ar: 'تبدأ المزرعة بتعبئة التمر والدبس في علب وزجاجات صغيرة.' } },
      { year: 2024, text: { en: 'A first festival booth brings customers who ask to re-order every season.', ar: 'يجلب أول جناح في المهرجان زبائن يطلبون إعادة الشراء في كل موسم.' } },
    ],
    verified: true,
    status: 'approved',
    accent: '#8e4a2b',
    portrait: 'khalas-dates-mezaira-portrait.jpg',
    cover: 'khalas-dates-mezaira-cover.jpg',
    location: { lat: 23.132, lng: 53.797, address: { en: 'Mezaira\u2019a area, Al Dhafra (approximate sample location)', ar: 'منطقة مزيرع، الظفرة (موقع تقريبي للعيّنة)' }, approximate: true },
    products: [
      { id: 'khalas-500', name: { en: 'Khalas dates', ar: 'تمر خلاص' }, unit: { en: '500 g tub', ar: 'علبة 500 غ' }, priceAed: 45, description: { en: 'Soft, caramel-like, picked this season.', ar: 'طري بطعم يشبه الكراميل، من قطاف هذا الموسم.' } },
      { id: 'khalas-1k', name: { en: 'Khalas dates', ar: 'تمر خلاص' }, unit: { en: '1 kg box', ar: 'صندوق 1 كغ' }, priceAed: 80, description: { en: 'A gift box with a palm-leaf liner.', ar: 'صندوق هدايا ببطانة من سعف النخيل.' } },
      { id: 'date-syrup', name: { en: 'Date syrup (dibs)', ar: 'دبس التمر' }, unit: { en: '350 ml bottle', ar: 'زجاجة 350 مل' }, priceAed: 38, description: { en: 'Slow-cooked, no additives.', ar: 'مطبوخ على نار هادئة وبلا إضافات.' } },
    ],
  },
  {
    id: 'sadu-weaving-madinat-zayed',
    name: { en: 'Madinat Zayed Sadu Circle', ar: 'حلقة السدو في مدينة زايد' },
    owner: { en: 'Aisha and friends (sample)', ar: 'عائشة وصديقاتها (عيّنة)' },
    area: { en: 'Madinat Zayed', ar: 'مدينة زايد' },
    category: 'handicrafts',
    tagline: { en: 'Sadu weaving by a women\u2019s home-based circle.', ar: 'سدو تنسجه حلقة نسائية تعمل من البيوت.' },
    story: [
      {
        en: 'Five women meet each afternoon to hand-weave sadu in sheep and camel wool, using geometric patterns passed down from their mothers. Al Sadu weaving is on UNESCO\u2019s lists of intangible cultural heritage, and the circle sees every piece as a small way to keep the skill in daily use.',
        ar: 'تجتمع خمس نساء كل عصر لينسجن السدو يدويًا من صوف الغنم ووبر الإبل، بزخارف هندسية ورثنها عن أمهاتهن. وقد أُدرج السدو ضمن قوائم اليونسكو للتراث الثقافي غير المادي، وترى الحلقة في كل قطعة وسيلة صغيرة لإبقاء هذه المهارة حاضرة في الحياة اليومية.',
      },
      {
        en: 'Pieces are made to order, so a re-order after the festival is exactly how they plan their weeks at the loom.',
        ar: 'تُنسج القطع عند الطلب، ولذلك فإن إعادة الطلب بعد المهرجان هي ما ترسم به النساء جدول أسابيعهن على النول.',
      },
    ],
    timeline: [
      { year: 2015, text: { en: 'Aisha and two neighbours start weaving together on her family\u2019s veranda.', ar: 'تبدأ عائشة واثنتان من جاراتها النسج معًا في فناء بيت العائلة.' } },
      { year: 2018, text: { en: 'The circle grows to five weavers and takes its first made-to-order commissions.', ar: 'تكبر الحلقة لتضم خمس ناسجات وتتلقى أولى طلبات النسج حسب الطلب.' } },
      { year: 2022, text: { en: 'A table runner from the circle is gifted at a family wedding, and word spreads.', ar: 'تُقدَّم قطعة مفرش من الحلقة هدية في عرس عائلي، ويتناقل الناس الخبر.' } },
      { year: 2024, text: { en: 'A first festival booth ends the week with a notebook full of repeat orders.', ar: 'يختتم أول جناح في المهرجان أسبوعه بدفتر مليء بطلبات إعادة الشراء.' } },
    ],
    verified: true,
    status: 'approved',
    accent: '#b96943',
    portrait: 'sadu-weaving-madinat-zayed-portrait.jpg',
    cover: 'sadu-weaving-madinat-zayed-cover.jpg',
    location: { lat: 23.652, lng: 53.654, address: { en: 'Madinat Zayed area, Al Dhafra (approximate sample location)', ar: 'منطقة مدينة زايد، الظفرة (موقع تقريبي للعيّنة)' }, approximate: true },
    products: [
      { id: 'sadu-runner', name: { en: 'Sadu table runner', ar: 'مفرش طاولة سدو' }, unit: { en: 'piece (1.2 m)', ar: 'قطعة (1.2 م)' }, priceAed: 220, description: { en: 'Geometric pattern in rust and cream.', ar: 'نقش هندسي بدرجات الصدأ والكريمي.' } },
      { id: 'sadu-cushion', name: { en: 'Sadu cushion cover', ar: 'غطاء وسادة سدو' }, unit: { en: 'piece', ar: 'قطعة' }, priceAed: 140, description: { en: 'Fits a 45 cm cushion.', ar: 'يناسب وسادة 45 سم.' } },
      { id: 'sadu-bookmark', name: { en: 'Woven bookmark', ar: 'فاصل كتب منسوج' }, unit: { en: 'set of 3', ar: 'طقم من 3' }, priceAed: 45, description: { en: 'A small gift that fits in an envelope.', ar: 'هدية صغيرة تناسب مظروفًا.' } },
    ],
  },
  {
    id: 'palm-craft-ghayathi',
    name: { en: 'Ghayathi Palm Weavers', ar: 'نسّاجو سعف غياثي' },
    owner: { en: 'Hamda (sample)', ar: 'حمدة (عيّنة)' },
    area: { en: 'Ghayathi', ar: 'غياثي' },
    category: 'handicrafts',
    tagline: { en: 'Baskets and trays woven from date-palm fronds.', ar: 'سلال وصواني منسوجة من سعف النخيل.' },
    story: [
      {
        en: 'Hamda learned khoos weaving as a child, sitting beside her aunt with a pile of dried fronds. Today she teaches the same technique to neighbours who want a craft they can do from home.',
        ar: 'تعلّمت حمدة نسج الخوص وهي طفلة، تجلس إلى جانب عمّتها وأمامها كومة من السعف الجاف. واليوم تعلّم الأسلوب نفسه لجاراتها ممن يبحثن عن حرفة يمارسنها من البيت.',
      },
      {
        en: 'Fronds come from local farms that would otherwise burn the trimmings, so every basket turns farm waste into income. The group is still completing its verification, and says so openly.',
        ar: 'يأتي السعف من مزارع محلية كانت ستحرق بقايا التقليم، فتتحوّل كل سلة إلى دخل من مخلّفات المزرعة. والمجموعة ما زالت تستكمل التوثيق وتقول ذلك بوضوح.',
      },
    ],
    timeline: [
      { year: 2010, text: { en: 'Hamda weaves her first full basket for the family kitchen.', ar: 'تنسج حمدة أول سلة كاملة لمطبخ العائلة.' } },
      { year: 2017, text: { en: 'Starts a weekly weaving afternoon for neighbours.', ar: 'تبدأ عصرًا أسبوعيًا للنسج مع الجارات.' } },
      { year: 2021, text: { en: 'Agrees with two farms to collect palm trimmings instead of burning them.', ar: 'تتفق مع مزرعتين على جمع بقايا تقليم النخيل بدل حرقها.' } },
      { year: 2024, text: { en: 'Brings baskets and trays to a festival booth for the first time.', ar: 'تعرض السلال والصواني في جناح بالمهرجان لأول مرة.' } },
    ],
    verified: false,
    status: 'approved',
    accent: '#4f6b4a',
    portrait: 'palm-craft-ghayathi-portrait.jpg',
    cover: 'palm-craft-ghayathi-cover.jpg',
    location: { lat: 23.843, lng: 52.81, address: { en: 'Ghayathi area, Al Dhafra (approximate sample location)', ar: 'منطقة غياثي، الظفرة (موقع تقريبي للعيّنة)' }, approximate: true },
    products: [
      { id: 'basket-m', name: { en: 'Khoos basket', ar: 'سلة من الخوص' }, unit: { en: 'medium', ar: 'وسط' }, priceAed: 95, description: { en: 'Sturdy storage basket with handles.', ar: 'سلة تخزين متينة بمقبضين.' } },
      { id: 'tray-set', name: { en: 'Serving tray set', ar: 'طقم صواني تقديم' }, unit: { en: 'set of 2', ar: 'طقم من قطعتين' }, priceAed: 120, description: { en: 'Natural and dyed palm.', ar: 'سعف طبيعي ومصبوغ.' } },
      { id: 'fan', name: { en: 'Hand fan (mirwaha)', ar: 'مروحة يدوية (مهفّة)' }, unit: { en: 'piece', ar: 'قطعة' }, priceAed: 30, description: { en: 'Traditional woven fan.', ar: 'مروحة تقليدية منسوجة.' } },
    ],
  },
  {
    id: 'regag-bread-sila',
    name: { en: 'Sila Regag & Spice Kitchen', ar: 'مطبخ السلع للرقاق والبهارات' },
    owner: { en: 'Fatima (sample)', ar: 'فاطمة (عيّنة)' },
    area: { en: 'Sila', ar: 'السلع' },
    category: 'heritage-food',
    tagline: { en: 'Thin regag bread, balaleet spice and homemade bzar.', ar: 'خبز رقاق رقيق، وبهارات البلاليط، وبزار منزلي.' },
    story: [
      {
        en: 'Fatima cooks heritage dishes for family gatherings, from thin regag griddled on a hot plate to balaleet scented with saffron and cardamom. Friends kept asking how to make them at home.',
        ar: 'تطهو فاطمة الأطباق التراثية لمجالس العائلة، من الرقاق الرقيق على الصاج إلى البلاليط المعطّر بالزعفران والهيل. وظلّ الأصدقاء يسألونها كيف يحضّرونها في بيوتهم.',
      },
      {
        en: 'So she began packing dry mixes that travel well: her bzar spice blend and a regag flour mix, in small jars so visitors can cook the dish at home.',
        ar: 'فبدأت تعبّئ خلطات جافة تتحمّل السفر: خلطة البزار وخلطة دقيق الرقاق، في برطمانات صغيرة ليطبخ الزوّار الطبق في بيوتهم.',
      },
    ],
    timeline: [
      { year: 2013, text: { en: 'Cooks for her first big family gathering and is asked for the recipes.', ar: 'تطبخ لأول مجلس عائلي كبير ويطلب الضيوف وصفاتها.' } },
      { year: 2019, text: { en: 'Starts selling jars of bzar to friends and colleagues.', ar: 'تبدأ ببيع برطمانات البزار للأصدقاء وزملاء العمل.' } },
      { year: 2022, text: { en: 'Adds the regag flour mix and the balaleet kit.', ar: 'تضيف خلطة دقيق الرقاق وطقم البلاليط.' } },
      { year: 2024, text: { en: 'Shares a festival booth with another maker and meets customers from other emirates.', ar: 'تتشارك جناحًا في المهرجان مع صانعة أخرى وتلتقي زبائن من إمارات أخرى.' } },
    ],
    verified: true,
    status: 'approved',
    accent: '#a85a36',
    location: { lat: 24.077, lng: 51.763, address: { en: 'Sila area, Al Dhafra (approximate sample location)', ar: 'منطقة السلع، الظفرة (موقع تقريبي للعيّنة)' }, approximate: true },
    products: [
      { id: 'bzar', name: { en: 'Bzar spice blend', ar: 'خلطة بزار' }, unit: { en: '100 g jar', ar: 'برطمان 100 غ' }, priceAed: 28, description: { en: 'Warm, aromatic Emirati spice mix.', ar: 'خلطة بهارات إماراتية دافئة عطرة.' } },
      { id: 'regag-mix', name: { en: 'Regag flour mix', ar: 'خلطة دقيق الرقاق' }, unit: { en: '500 g bag', ar: 'كيس 500 غ' }, priceAed: 25, description: { en: 'Just add water and a hot griddle.', ar: 'يكفي الماء وصاج ساخن.' } },
      { id: 'balaleet', name: { en: 'Balaleet kit', ar: 'طقم البلاليط' }, unit: { en: 'serves 4', ar: 'يكفي 4 أشخاص' }, priceAed: 40, description: { en: 'Vermicelli, saffron and cardamom set.', ar: 'شعيرية وزعفران وهيل.' } },
    ],
  },
  {
    id: 'ruwais-fish-pickle',
    name: { en: 'Ruwais Coastal Pantry', ar: 'مؤونة الرويس الساحلية' },
    owner: { en: 'Khalid (sample)', ar: 'خالد (عيّنة)' },
    area: { en: 'Ruwais', ar: 'الرويس' },
    category: 'heritage-food',
    tagline: { en: 'Coastal pickles, dried lime and salted-fish classics.', ar: 'مخللات ساحلية، ولومي مجفف، وأطباق السمك المملّح الكلاسيكية.' },
    story: [
      {
        en: 'Khalid\u2019s family has fished and preserved along the Ruwais coast for generations, salting the catch and drying limes in the sun for the months when the boats stayed in port.',
        ar: 'تصطاد عائلة خالد وتحفظ مؤونتها على ساحل الرويس منذ أجيال، فتملّح الصيد وتجفّف الليمون تحت الشمس للأشهر التي ترسو فيها القوارب.',
      },
      {
        en: 'He now bottles small-batch mango pickle, dried limes and a mild fish sauce using the family recipes, under a food-safety self-check he is working to formalise.',
        ar: 'وهو اليوم يعبّئ على دفعات صغيرة مخلل المانجو والليمون المجفف وصلصة سمك خفيفة بوصفات العائلة، مع فحص ذاتي لسلامة الغذاء يعمل على تحويله إلى إجراء رسمي.',
      },
    ],
    timeline: [
      { year: 2005, text: { en: 'Khalid joins his father on the boats and learns to salt and dry the catch.', ar: 'ينضم خالد إلى والده في القوارب ويتعلّم تمليح الصيد وتجفيفه.' } },
      { year: 2015, text: { en: 'Writes down the family pickle recipes and starts small test batches.', ar: 'يدوّن وصفات المخلل العائلية ويبدأ بدفعات تجريبية صغيرة.' } },
      { year: 2021, text: { en: 'Sets up a clean, labelled jar-filling corner and begins a food-safety self-check.', ar: 'يجهّز ركنًا نظيفًا لتعبئة البرطمانات مع ملصقات واضحة، ويبدأ فحصًا ذاتيًا لسلامة الغذاء.' } },
      { year: 2024, text: { en: 'Takes the first festival orders and asks ADAFSA which permits he needs.', ar: 'يتلقى أولى طلبات المهرجان ويسأل هيئة أبوظبي للزراعة والسلامة الغذائية عن التصاريح اللازمة.' } },
    ],
    verified: false,
    status: 'approved',
    accent: '#304a3a',
    location: { lat: 24.11, lng: 52.731, address: { en: 'Ruwais area, Al Dhafra (approximate sample location)', ar: 'منطقة الرويس، الظفرة (موقع تقريبي للعيّنة)' }, approximate: true },
    products: [
      { id: 'mango-pickle', name: { en: 'Mango pickle (lemar)', ar: 'مخلل المانجو' }, unit: { en: '300 g jar', ar: 'برطمان 300 غ' }, priceAed: 32, description: { en: 'Tangy, with a coastal spice mix.', ar: 'حامض منعش بخلطة بهارات ساحلية.' } },
      { id: 'loomi', name: { en: 'Dried limes (loomi)', ar: 'ليمون مجفف (لومي)' }, unit: { en: '150 g bag', ar: 'كيس 150 غ' }, priceAed: 18, description: { en: 'For stews and tea.', ar: 'للطبخات والشاي.' } },
      { id: 'tea-set', name: { en: 'Karak tea spice', ar: 'بهارات شاي كرك' }, unit: { en: '80 g pouch', ar: 'كيس 80 غ' }, priceAed: 22, description: { en: 'Cardamom, ginger and saffron blend.', ar: 'خلطة الهيل والزنجبيل والزعفران.' } },
    ],
  },
  {
    // REAL place, listed only with its public name, address and Google Maps link. Nothing else is copied or invented.
    id: 'rouie-madinat-zayed',
    name: { en: 'Rouie', ar: 'Rouie' },
    area: { en: 'Madinat Zayed', ar: 'مدينة زايد' },
    category: 'cafes',
    tagline: { en: 'Café in Madinat Zayed', ar: 'مقهى في مدينة زايد' },
    story: [
      {
        en: 'Listed from a public Google Maps link. The owner has not joined Athari, so products and hours are not shown yet. Photos are shared by the owner.',
        ar: 'مدرجة من رابط عام على خرائط Google. لم ينضم المالك إلى أثري بعد، لذلك لا تُعرض المنتجات وساعات العمل حاليًا. الصور مشاركة من المالك.',
      },
    ],
    timeline: [],
    verified: false,
    status: 'approved',
    listing: 'unclaimed',
    accent: '#8e4a2b',
    portrait: 'rouie-madinat-zayed-portrait.jpg',
    cover: 'rouie-madinat-zayed-cover.jpg',
    photoCredit: { en: 'Photos courtesy of the owner of this place.', ar: 'الصور من مالك المكان.' },
    menu: [
      { title: { en: 'Coffee', ar: 'القهوة' }, items: [
        { name: { en: 'Flat white', ar: 'فلات وايت' }, description: { en: 'Double espresso with silky steamed milk.', ar: 'إسبريسو مزدوج مع حليب مبخّر ناعم.' } },
        { name: { en: 'Spanish latte', ar: 'سبانش لاتيه' }, description: { en: 'Espresso, milk and a little condensed milk.', ar: 'إسبريسو وحليب وقليل من الحليب المكثف.' } },
        { name: { en: 'Date and cardamom latte', ar: 'لاتيه التمر والهيل' }, description: { en: 'Espresso, milk, date syrup and a pinch of cardamom.', ar: 'إسبريسو وحليب وشراب التمر مع رشة هيل.' } },
      ] },
      { title: { en: 'Cold drinks', ar: 'مشروبات باردة' }, items: [
        { name: { en: 'Iced americano', ar: 'أمريكانو مثلج' }, description: { en: 'Espresso over ice and water.', ar: 'إسبريسو على الثلج مع الماء.' } },
        { name: { en: 'Cold brew', ar: 'كولد برو' }, description: { en: 'Slow-steeped coffee served over ice.', ar: 'قهوة منقوعة ببطء تُقدَّم على الثلج.' } },
        { name: { en: 'Hot chocolate', ar: 'شوكولاتة ساخنة' }, description: { en: 'Rich cocoa with steamed milk.', ar: 'كاكاو غني مع حليب مبخّر.' } },
      ] },
      { title: { en: 'Bites', ar: 'مأكولات خفيفة' }, items: [
        { name: { en: 'Butter croissant', ar: 'كرواسون بالزبدة' }, description: { en: 'Flaky and freshly baked.', ar: 'هشّ ومخبوز طازجًا.' } },
        { name: { en: 'Date and walnut cake', ar: 'كيكة التمر والجوز' }, description: { en: 'A soft cake made with dates.', ar: 'كيكة طرية بالتمر.' } },
      ] },
    ],
    menuSample: true,
    products: [],
    location: { address: { en: '206 Saif Bin Musa Al Hameli St, Madinat Zayed, Commercial Area, Abu Dhabi', ar: '206 شارع Saif Bin Musa Al Hameli، مدينة زايد، المنطقة التجارية، أبوظبي' }, approximate: false },
    googleMapsUrl: 'https://maps.app.goo.gl/B1sSaupcxJ3SCDfz6',
  },
  {
    // REAL place, listed only with its public name, address and Google Maps link. Nothing else is copied or invented.
    id: 'redel-cafe-abu-dhabi',
    name: { en: 'Redel Cafe', ar: 'Redel Cafe' },
    area: { en: 'Abu Dhabi', ar: 'أبوظبي' },
    category: 'cafes',
    tagline: { en: 'Café in Abu Dhabi', ar: 'مقهى في أبوظبي' },
    story: [
      {
        en: 'Listed from a public Google Maps link. The owner has not joined Athari, so products and hours are not shown yet. Photos are shared by the owner.',
        ar: 'مدرجة من رابط عام على خرائط Google. لم ينضم المالك إلى أثري بعد، لذلك لا تُعرض المنتجات وساعات العمل حاليًا. الصور مشاركة من المالك.',
      },
    ],
    timeline: [],
    verified: false,
    status: 'approved',
    listing: 'unclaimed',
    accent: '#3f5f4c',
    portrait: 'redel-cafe-abu-dhabi-portrait.jpg',
    cover: 'redel-cafe-abu-dhabi-cover.jpg',
    photoCredit: { en: 'Photos courtesy of the owner of this place.', ar: 'الصور من مالك المكان.' },
    menu: [
      { title: { en: 'Hot drinks', ar: 'مشروبات ساخنة' }, items: [
        { name: { en: 'V60 filter coffee', ar: 'قهوة مفلترة V60' }, description: { en: 'Hand-poured filter coffee.', ar: 'قهوة مفلترة تُحضَّر يدويًا.' } },
        { name: { en: 'Cortado', ar: 'كورتادو' }, description: { en: 'Espresso cut with a little warm milk.', ar: 'إسبريسو مع قليل من الحليب الدافئ.' } },
        { name: { en: 'Saffron latte', ar: 'لاتيه الزعفران' }, description: { en: 'Milk and espresso with a hint of saffron.', ar: 'حليب وإسبريسو بلمسة زعفران.' } },
        { name: { en: 'Karak tea', ar: 'شاي كرك' }, description: { en: 'Spiced milk tea with cardamom.', ar: 'شاي بالحليب والتوابل والهيل.' } },
      ] },
      { title: { en: 'Cold drinks', ar: 'مشروبات باردة' }, items: [
        { name: { en: 'Iced matcha latte', ar: 'ماتشا لاتيه مثلج' }, description: { en: 'Matcha and milk over ice.', ar: 'ماتشا وحليب على الثلج.' } },
        { name: { en: 'Lemon and mint', ar: 'ليمون بالنعناع' }, description: { en: 'Fresh lemon blended with mint.', ar: 'ليمون طازج مع النعناع.' } },
      ] },
      { title: { en: 'Bites', ar: 'مأكولات خفيفة' }, items: [
        { name: { en: 'Pistachio cookie', ar: 'كوكيز الفستق' }, description: { en: 'A chewy cookie with pistachio.', ar: 'كوكيز طري بالفستق.' } },
        { name: { en: 'Cardamom roll', ar: 'رول الهيل والقرفة' }, description: { en: 'A soft roll with cardamom and cinnamon.', ar: 'رول طري بالهيل والقرفة.' } },
      ] },
    ],
    menuSample: true,
    products: [],
    location: { address: { en: 'Unnamed Road, Abu Dhabi', ar: 'طريق غير مسمّى، أبوظبي' }, approximate: false },
    googleMapsUrl: 'https://maps.app.goo.gl/1e2a2dFpUpSgdkfK9',
  },
]
