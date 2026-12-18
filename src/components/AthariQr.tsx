import { useMemo } from 'react'
import { assetUrl } from '../config'
import { QR_COLORS } from '../lib/brandColors'
import { buildGeometry, encodeMatrix } from '../lib/qrPath'

interface Props {
  /** Text to encode, normally a maker or landing URL. */
  value: string
  /** Rendered width and height in px. Omit to fill the parent width. */
  size?: number
  /** Accessible name. */
  title: string
  className?: string
}

/** Athari Signature QR: a real QR symbol (error correction H, 4 module quiet zone) drawn as flat branded SVG. */
export default function AthariQr({ value, size, title, className }: Props) {
  const g = useMemo(() => buildGeometry(encodeMatrix(value)), [value])
  const v = g.viewBox
  const { plate, logo } = g
  return (
    <svg
      viewBox={`0 0 ${v} ${v}`}
      width={size}
      height={size}
      role="img"
      aria-label={title}
      className={className}
      style={size ? undefined : { width: '100%', height: 'auto' }}
      shapeRendering="geometricPrecision"
      data-athari-qr=""
    >
      <title>{title}</title>
      <rect width={v} height={v} fill={QR_COLORS.background} />
      <path d={g.dataPath} fill={QR_COLORS.modules} stroke={QR_COLORS.modules} strokeWidth={0.03} strokeLinejoin="round" />
      <path d={g.finderFrames} fill={QR_COLORS.finderFrame} fillRule="evenodd" />
      {g.finderCenters.map((c) => (
        <circle key={`${c.cx}-${c.cy}`} cx={c.cx} cy={c.cy} r={c.r} fill={QR_COLORS.finderCenter} />
      ))}
      <rect x={plate.x} y={plate.y} width={plate.side} height={plate.side} rx={plate.radius} fill={QR_COLORS.background} />
      <image href={assetUrl('logo-mark.png')} x={logo.x} y={logo.y} width={logo.w} height={logo.h} preserveAspectRatio="xMidYMid meet" />
    </svg>
  )
}
