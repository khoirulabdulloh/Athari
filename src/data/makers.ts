import type { Category, Maker } from '../types'

// All makers below are FICTIONAL sample data created for the hackathon demo.
export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'honey-dates', label: 'Honey & Dates' },
  { id: 'handicrafts', label: 'Handicrafts' },
  { id: 'heritage-food', label: 'Heritage Food' },
]

export const categoryLabel: Record<Category, string> = {
  'honey-dates': 'Honey & Dates',
  handicrafts: 'Handicrafts',
  'heritage-food': 'Heritage Food',
}

export const makers: Maker[] = [
  {
    id: 'sidr-honey-liwa',
    name: 'Liwa Sidr Apiary',
    owner: 'Salem (sample)',
    area: 'Liwa',
    category: 'honey-dates',
    tagline: 'Slow-harvested sidr honey from the dunes edge.',
    story:
      'Salem started with three hives behind the family farm after a wet winter made the sidr trees bloom late. Today his bees forage around Liwa oasis, and every jar is filled by hand in small batches. Visitors meet him at the festival booth, but his hives work all year.',
    verified: true,
    accent: '#b98a3e',
    products: [
      { id: 'sidr-250', name: 'Sidr honey', unit: '250 g jar', priceAed: 85, description: 'Dark, rich and slightly buttery. Small batch.' },
      { id: 'sidr-500', name: 'Sidr honey', unit: '500 g jar', priceAed: 160, description: 'The family size for tea and breakfast.' },
      { id: 'comb-200', name: 'Honeycomb', unit: '200 g box', priceAed: 70, description: 'Raw comb, cut to order after harvest.' },
    ],
  },
  {
    id: 'khalas-dates-mezaira',
    name: 'Mezaira\'a Khalas Farm',
    owner: 'Mariam (sample)',
    area: 'Mezaira\'a',
    category: 'honey-dates',
    tagline: 'Hand-picked Khalas dates from a third-generation grove.',
    story:
      'Mariam\'s grandfather planted the first rows of palms; she now runs the grove with her two brothers. Dates are picked by hand at the rutab stage and packed the same week. The farm is a short drive from the main road but far from any delivery app.',
    verified: true,
    accent: '#8e4a2b',
    products: [
      { id: 'khalas-500', name: 'Khalas dates', unit: '500 g tub', priceAed: 45, description: 'Soft, caramel-like, picked this season.' },
      { id: 'khalas-1k', name: 'Khalas dates', unit: '1 kg box', priceAed: 80, description: 'A gift box with a palm-leaf liner.' },
      { id: 'date-syrup', name: 'Date syrup (dibs)', unit: '350 ml bottle', priceAed: 38, description: 'Slow-cooked, no additives.' },
    ],
  },
  {
    id: 'sadu-weaving-madinat-zayed',
    name: 'Madinat Zayed Sadu Circle',
    owner: 'Aisha and friends (sample)',
    area: 'Madinat Zayed',
    category: 'handicrafts',
    tagline: 'Sadu weaving by a women\'s home-based circle.',
    story:
      'Five women meet each afternoon to hand-weave sadu in sheep and camel wool, using patterns passed down from their mothers. Pieces are made to order, so a re-order after the festival is exactly how they plan production.',
    verified: true,
    accent: '#b96943',
    products: [
      { id: 'sadu-runner', name: 'Sadu table runner', unit: 'piece (1.2 m)', priceAed: 220, description: 'Geometric pattern in rust and cream.' },
      { id: 'sadu-cushion', name: 'Sadu cushion cover', unit: 'piece', priceAed: 140, description: 'Fits a 45 cm cushion.' },
      { id: 'sadu-bookmark', name: 'Woven bookmark', unit: 'set of 3', priceAed: 45, description: 'A small gift that fits in an envelope.' },
    ],
  },
  {
    id: 'palm-craft-ghayathi',
    name: 'Ghayathi Palm Weavers',
    owner: 'Hamda (sample)',
    area: 'Ghayathi',
    category: 'handicrafts',
    tagline: 'Baskets and trays woven from date-palm fronds.',
    story:
      'Hamda learned khoos weaving as a child and now teaches it to neighbours. Fronds come from local farms that would otherwise burn the trimmings, so every basket turns farm waste into income.',
    verified: false,
    accent: '#4f6b4a',
    products: [
      { id: 'basket-m', name: 'Khoos basket', unit: 'medium', priceAed: 95, description: 'Sturdy storage basket with handles.' },
      { id: 'tray-set', name: 'Serving tray set', unit: 'set of 2', priceAed: 120, description: 'Natural and dyed palm.' },
      { id: 'fan', name: 'Hand fan (mirwaha)', unit: 'piece', priceAed: 30, description: 'Traditional woven fan.' },
    ],
  },
  {
    id: 'regag-bread-sila',
    name: 'Sila Regag & Spice Kitchen',
    owner: 'Fatima (sample)',
    area: 'Sila',
    category: 'heritage-food',
    tagline: 'Thin regag bread, balaleet spice and homemade bzar.',
    story:
      'Fatima cooks heritage dishes for family gatherings and, after friends kept asking, began selling dry mixes that travel well. Her bzar spice blend and regag flour mix are packed in small jars so visitors can cook the dish at home.',
    verified: true,
    accent: '#a85a36',
    products: [
      { id: 'bzar', name: 'Bzar spice blend', unit: '100 g jar', priceAed: 28, description: 'Warm, aromatic Emirati spice mix.' },
      { id: 'regag-mix', name: 'Regag flour mix', unit: '500 g bag', priceAed: 25, description: 'Just add water and a hot griddle.' },
      { id: 'balaleet', name: 'Balaleet kit', unit: 'serves 4', priceAed: 40, description: 'Vermicelli, saffron and cardamom set.' },
    ],
  },
  {
    id: 'ruwais-fish-pickle',
    name: 'Ruwais Coastal Pantry',
    owner: 'Khalid (sample)',
    area: 'Ruwais',
    category: 'heritage-food',
    tagline: 'Coastal pickles, dried lime and salted-fish classics.',
    story:
      'Khalid\'s family has fished and preserved along the Ruwais coast for generations. He now bottles small-batch mango pickle, dried limes and a mild fish sauce using the family recipes, under a food-safety self-check he is working to formalise.',
    verified: false,
    accent: '#304a3a',
    products: [
      { id: 'mango-pickle', name: 'Mango pickle (lemar)', unit: '300 g jar', priceAed: 32, description: 'Tangy, with a coastal spice mix.' },
      { id: 'loomi', name: 'Dried limes (loomi)', unit: '150 g bag', priceAed: 18, description: 'For stews and tea.' },
      { id: 'tea-set', name: 'Karak tea spice', unit: '80 g pouch', priceAed: 22, description: 'Cardamom, ginger and saffron blend.' },
    ],
  },
]

export function getMaker(id: string | undefined): Maker | undefined {
  return makers.find((m) => m.id === id)
}
