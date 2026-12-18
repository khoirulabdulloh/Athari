// Set to a file name inside public/images/makers/ (for example 'hero.jpg') to show a real hero photo.
export const heroPhoto: string | undefined = undefined

export const assetUrl = (file: string): string => `${import.meta.env.BASE_URL}${file}`
// Uploaded photos are stored as data: URLs in the maker record; bundled photos are file names in public/images/makers/.
export const makerPhotoUrl = (file: string): string => (file.startsWith('data:') ? file : assetUrl(`images/makers/${file}`))
