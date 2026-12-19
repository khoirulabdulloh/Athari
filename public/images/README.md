# Maker photos

Athari shows illustrated artwork by default. Photos are optional: drop files into `makers/` and set the matching fields in `src/data/makers.ts`. If a file is missing or fails to load, the illustration (cover) or the initial letter (avatar) is shown instead.

- Cover (landscape, 1200x675 recommended, under 300 KB): `makers/<maker-id>-cover.jpg`, set `cover: '<maker-id>-cover.jpg'`.
- Portrait (square, 640x640): `makers/<maker-id>-portrait.jpg`, set `portrait: '<maker-id>-portrait.jpg'`.
- Home hero photos: `makers/hero-1.jpg`, `makers/hero-2.jpg` (AI-generated, illustrative), listed in `heroPhotos` in `src/config.ts`.

The photos shown for the sample makers `khalas-dates-mezaira`, `sidr-honey-liwa`, `sadu-weaving-madinat-zayed` and `palm-craft-ghayathi` are illustrative AI-generated portraits of fictional people. They must be replaced with real, consented photos of the actual makers for any real launch.

## Other photos

- `categories/*.jpg`: AI-generated illustrations for the Home category cards.
- `makers/rouie-madinat-zayed-*.jpg` and `makers/redel-cafe-abu-dhabi-*.jpg`: photos supplied by the owner of each café, shown as owner-provided and illustrative.

## Place photos (`places/`)

`liwa-sign.jpg`, `al-dhafra-fort.jpg` and `mezairaa-fort.jpg` are real photographs of real places, supplied by the project maintainer. **The original photographer and the source were not recorded, and no licence is known.** They are not covered by the repository's MIT licence. Replace them with photos whose licence you can state (for example your own, or openly licensed images with attribution) before any use beyond this demo, or remove them on request of the rights holder.
