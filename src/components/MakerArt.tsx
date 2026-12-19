import type { Category } from '../types'
import { useI18n } from '../i18n'

interface Props {
  accent: string
  category: Category
  seed: string
  initial?: string
  className?: string
}

// Styled SVG placeholder instead of a photo: dunes + a category motif.
export default function MakerArt({ accent, category, seed, initial, className = '' }: Props) {
  const { t } = useI18n()
  const gid = `g-${seed}`
  return (
    <svg
      viewBox="0 0 400 240"
      role="img"
      aria-label={t('art.alt')}
      className={`block w-full ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#faf7f0" />
          <stop offset="1" stopColor="#ecd9b5" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${gid})`} />
      <circle cx="320" cy="64" r="30" fill={accent} opacity="0.85" />
      <path d="M0 170 Q80 120 170 160 T400 140 V240 H0Z" fill={accent} opacity="0.35" />
      <path d="M0 200 Q100 150 200 190 T400 175 V240 H0Z" fill={accent} opacity="0.7" />
      <g transform="translate(110 70)" fill="#ffffff" stroke={accent} strokeWidth="3" strokeLinejoin="round">
        {category === 'honey-dates' && (
          <>
            <rect x="0" y="22" width="110" height="80" rx="18" />
            <rect x="14" y="6" width="82" height="22" rx="6" fill={accent} />
            <path d="M30 56 h50 M30 72 h50" strokeLinecap="round" />
          </>
        )}
        {category === 'handicrafts' && (
          <>
            <path d="M0 20 H110 V104 H0Z" />
            <path d="M0 20 L27 44 L55 20 L82 44 L110 20 M0 62 L27 86 L55 62 L82 86 L110 62" fill="none" strokeLinecap="round" />
          </>
        )}
        {category === 'heritage-food' && (
          <>
            <path d="M0 50 H110 Q110 104 55 104 Q0 104 0 50Z" />
            <path d="M30 40 q-8 -14 0 -26 M55 40 q-8 -14 0 -26 M80 40 q-8 -14 0 -26" fill="none" strokeLinecap="round" />
          </>
        )}
        {category === 'cafes' && (
          <>
            <path d="M12 46 H84 V74 Q84 104 48 104 Q12 104 12 74Z" />
            <path d="M84 54 H94 Q104 54 104 66 Q104 80 88 80" fill="none" strokeLinecap="round" />
            <path d="M32 36 q-7 -9 0 -18 M50 36 q-7 -9 0 -18 M68 36 q-7 -9 0 -18" fill="none" strokeLinecap="round" />
          </>
        )}
      </g>
      {initial && (
        <>
          <circle cx="56" cy="96" r="24" fill="#ffffff" stroke={accent} strokeWidth="3" />
          <text x="56" y="105" textAnchor="middle" fontSize="26" fontWeight="700" fontFamily="Georgia, serif" fill={accent}>
            {initial}
          </text>
        </>
      )}
    </svg>
  )
}
