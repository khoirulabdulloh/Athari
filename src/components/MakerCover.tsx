import { useState } from 'react'
import type { Maker } from '../types'
import { makerPhotoUrl } from '../config'
import MakerArt from './MakerArt'

interface Props {
  maker: Maker
  seed: string
  className?: string
  showInitial?: boolean
}

// Shows the maker's real photo when one is configured and loads; otherwise the illustrated placeholder.
export default function MakerCover({ maker, seed, className = '', showInitial = true }: Props) {
  const [failed, setFailed] = useState(false)
  if (maker.photo && !failed) {
    return (
      <img
        src={makerPhotoUrl(maker.photo)}
        alt={`${maker.name}, ${maker.area}`}
        className={`block w-full object-cover ${className}`}
        onError={() => setFailed(true)}
      />
    )
  }
  return (
    <MakerArt
      accent={maker.accent}
      category={maker.category}
      seed={seed}
      initial={showInitial ? maker.name.charAt(0) : undefined}
      className={className}
    />
  )
}
