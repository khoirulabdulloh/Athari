import { useState } from 'react'
import type { Maker } from '../types'
import { makerPhotoUrl } from '../config'
import { useI18n } from '../i18n'

interface Props {
  maker: Maker
  /** Tailwind size and text classes, for example "size-14 text-2xl". */
  className?: string
  /** Give the portrait a text alternative. Leave false when the maker's name is shown right next to it. */
  describe?: boolean
}

// Round avatar: the portrait photo when set and loading, otherwise the first letter of the name.
export default function MakerAvatar({ maker, className = 'size-14 text-2xl', describe = false }: Props) {
  const { t, tr } = useI18n()
  const [failed, setFailed] = useState(false)
  const base = `shrink-0 rounded-full border-4 border-white ${className}`
  if (maker.portrait && !failed) {
    return (
      <img
        src={makerPhotoUrl(maker.portrait)}
        alt={describe ? t('photo.portraitAlt', { owner: tr(maker.owner ?? maker.name) }) : ''}
        width={640}
        height={640}
        loading="lazy"
        decoding="async"
        className={`${base} bg-soft object-cover`}
        onError={() => setFailed(true)}
      />
    )
  }
  return (
    <span aria-hidden="true" className={`${base} grid place-items-center bg-palm-700 font-display font-bold text-white`}>
      {tr(maker.name).charAt(0)}
    </span>
  )
}
