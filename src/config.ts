// Hero photos (illustrative, AI-generated) in public/images/makers/. Empty list = show the illustration.
// They are mirrored so the subject sits on the right, away from the headline (flipped back in Arabic/RTL).
export const heroPhotos: string[] = ['hero-1.jpg', 'hero-2.jpg']

export const assetUrl = (file: string): string => `${import.meta.env.BASE_URL}${file}`
// Uploaded photos are stored as data: URLs in the maker record; bundled photos are file names in public/images/makers/.
export const makerPhotoUrl = (file: string): string => (file.startsWith('data:') ? file : assetUrl(`images/makers/${file}`))
