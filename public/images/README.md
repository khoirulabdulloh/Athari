# Maker photos

Athari shows illustrated artwork by default. Photos are optional: drop files into `makers/` and set the matching fields in `src/data/makers.ts`. If a file is missing or fails to load, the illustration (cover) or the initial letter (avatar) is shown instead.

- Cover (landscape, 1200x675 recommended, under 300 KB): `makers/<maker-id>-cover.jpg`, set `cover: '<maker-id>-cover.jpg'`.
- Portrait (square, 640x640): `makers/<maker-id>-portrait.jpg`, set `portrait: '<maker-id>-portrait.jpg'`.
- Home hero photos: `makers/hero-1.jpg`, `makers/hero-2.jpg` (AI-generated, illustrative), listed in `heroPhotos` in `src/config.ts`.

The photos shown for the sample makers `khalas-dates-mezaira`, `sidr-honey-liwa`, `sadu-weaving-madinat-zayed` and `palm-craft-ghayathi` are illustrative AI-generated portraits of fictional people. They must be replaced with real, consented photos of the actual makers for any real launch.
