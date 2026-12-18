import type { Trail } from '../types'

// Sample routes for demo purposes. Drive times are rough estimates, not navigation advice.
export const trails: Trail[] = [
  {
    id: 'liwa-honey-dunes',
    title: 'Liwa Honey & Dunes Loop',
    driveTime: 'About 1.5 h loop',
    bestSeason: 'Oct to Mar',
    description: 'Meet the beekeeper, walk among the oasis palms and watch the dunes at golden hour.',
    stops: [
      { kind: 'maker', makerId: 'sidr-honey-liwa', note: 'Apiary visit and honey tasting' },
      { kind: 'place', name: 'Liwa oasis viewpoint', note: 'Sunset over the Empty Quarter dunes' },
      { kind: 'maker', makerId: 'khalas-dates-mezaira', note: 'Date grove stop on the way back' },
    ],
  },
  {
    id: 'date-farm-circuit',
    title: 'Date Farm Circuit',
    driveTime: 'About 2 h with stops',
    bestSeason: 'Jun to Sep (harvest)',
    description: 'Follow the harvest through family groves and see how dates are picked and packed.',
    stops: [
      { kind: 'maker', makerId: 'khalas-dates-mezaira', note: 'Pick and taste rutab dates' },
      { kind: 'place', name: 'Mezaira\'a heritage fort', note: 'Short cultural stop' },
      { kind: 'maker', makerId: 'palm-craft-ghayathi', note: 'Palm-frond weaving demo' },
    ],
  },
  {
    id: 'heritage-crafts-trail',
    title: 'Heritage Crafts Trail',
    driveTime: 'About 2.5 h',
    bestSeason: 'Nov to Mar',
    description: 'From sadu looms to home kitchens, meet the people keeping Al Dhafra traditions alive.',
    stops: [
      { kind: 'maker', makerId: 'sadu-weaving-madinat-zayed', note: 'Watch sadu weaving' },
      { kind: 'place', name: 'Madinat Zayed souq', note: 'Coffee and local shops' },
      { kind: 'maker', makerId: 'regag-bread-sila', note: 'Regag cooking and spice stop' },
    ],
  },
  {
    id: 'coastal-flavours',
    title: 'Coastal Flavours Drive',
    driveTime: 'About 3 h round trip',
    bestSeason: 'Nov to Apr',
    description: 'A coastal day out from Ghayathi to Ruwais with pickles, spices and sea air.',
    stops: [
      { kind: 'maker', makerId: 'palm-craft-ghayathi', note: 'Morning basket-weaving stop' },
      { kind: 'maker', makerId: 'ruwais-fish-pickle', note: 'Pantry visit and pickle tasting' },
      { kind: 'place', name: 'Ruwais corniche', note: 'Lunch and a seaside walk' },
    ],
  },
]
