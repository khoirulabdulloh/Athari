import { useState } from 'react'
import type { Maker } from '../types'
import { makerPhotoUrl } from '../config'
import { useI18n } from '../i18n'
import MakerArt from './MakerArt'

interface Props {
  maker: Maker
  seed: string
  className?: string
  showInitial?: boolean
  /** Load immediately instead of lazily, for the main image of a page. */
  eager?: boolean
}

// Shows the maker's cover photo when one is set and loads; otherwise the illustrated placeholder.
// The caller sets the height (for example h-36), so the box is reserved before the image arrives.
export default function MakerCover({ maker, seed, className = '', showInitial = true, eager = false }: Props) {
  const { t, tr } = useI18n()
  const [failed, setFailed] = useState(false)
  if (maker.cover && !failed) {
    return (
      <img
        src={makerPhotoUrl(maker.cover)}
        alt={t('photo.coverAlt', { name: tr(maker.name), area: tr(maker.area) })}
        width={1200}
        height={675}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`block w-full object-cover object-[50%_40%] ${className}`}
        onError={() => setFailed(true)}
      />
    )
  }
  return (
    <MakerArt
      accent={maker.accent}
      category={maker.category}
      seed={seed}
      initial={showInitial ? tr(maker.name).charAt(0) : undefined}
      className={className}
    />
  )
}
