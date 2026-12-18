// Set to a file name inside public/images/makers/ (for example 'hero.jpg') to show a real hero photo.
export const heroPhoto: string | undefined = undefined

export const assetUrl = (file: string): string => `${import.meta.env.BASE_URL}${file}`
export const makerPhotoUrl = (file: string): string => assetUrl(`images/makers/${file}`)
