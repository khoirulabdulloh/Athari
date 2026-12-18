# Optional real photos

Athari shows illustrated artwork by default. To use real photos (with the maker's consent), drop files into `makers/` and set the matching field. No other code changes are needed. If a file is missing, the illustration is shown instead.

- Maker photos: `public/images/makers/<maker-id>.jpg` (for example `sidr-honey-liwa.jpg`), and set `photo: '<maker-id>.jpg'` on that maker in `src/data/makers.ts`.
- Home hero photo: `public/images/makers/hero.jpg`, and set `heroPhoto = 'hero.jpg'` in `src/config.ts`.

Recommended: landscape, at least 1200 px wide, under 300 KB each. Do not use stock or AI-generated photos of real-looking people.
