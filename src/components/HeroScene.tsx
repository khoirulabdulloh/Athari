import { useEffect, useState } from 'react'
import { heroPhotos, makerPhotoUrl } from '../config'

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 Q-6 -60 2 -120" stroke="#5a4630" strokeWidth="7" fill="none" strokeLinecap="round" />
      <g fill="none" stroke="#304a3a" strokeWidth="6" strokeLinecap="round">
        <path d="M2 -120 Q-40 -150 -70 -118" />
        <path d="M2 -120 Q-30 -170 -55 -150" />
        <path d="M2 -120 Q10 -175 40 -165" />
        <path d="M2 -120 Q50 -150 78 -112" />
        <path d="M2 -120 Q30 -120 56 -92" />
        <path d="M2 -120 Q-20 -116 -46 -88" />
      </g>
      <circle cx="-4" cy="-112" r="5" fill="#b96943" />
      <circle cx="6" cy="-110" r="5" fill="#b96943" />
    </g>
  )
}

// Hero: AI-generated illustrative photos (crossfade), falling back to an SVG illustration if none load. Configure in src/config.ts.
export default function HeroScene({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState<string[]>([])
  const [idx, setIdx] = useState(0)
  const photos = heroPhotos.filter((p) => !failed.includes(p))
  useEffect(() => {
    if (photos.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setIdx((i) => i + 1), 6000)
    return () => window.clearInterval(id)
  }, [photos.length])
  if (photos.length > 0) {
    const active = idx % photos.length
    return (
      <div className={`relative h-full w-full ${className}`}>
        {photos.map((p, i) => (
          <img
            key={p}
            src={makerPhotoUrl(p)}
            alt=""
            aria-hidden="true"
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 rtl:-scale-x-100 ${i === active ? 'opacity-100' : 'opacity-0'}`}
            onError={() => setFailed((f) => [...f, p])}
          />
        ))}
      </div>
    )
  }
  return (
    <svg viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`h-full w-full rtl:-scale-x-100 ${className}`}>
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6efdf" />
          <stop offset="1" stopColor="#ecd5a9" />
        </linearGradient>
      </defs>
      <rect width="800" height="360" fill="url(#hero-sky)" />
      <circle cx="610" cy="96" r="52" fill="#b96943" opacity="0.9" />
      <path d="M0 250 Q160 190 320 240 T640 220 T800 235 V360 H0Z" fill="#d8b88a" opacity="0.65" />
      <Palm x={420} y={270} s={0.9} />
      <Palm x={540} y={262} s={1.15} />
      <Palm x={730} y={268} s={1} />
      <path d="M0 300 Q200 250 420 292 T800 280 V360 H0Z" fill="#c79a63" />
      <g transform="translate(300 262)">
        <path d="M0 0 H150 Q150 78 75 78 Q0 78 0 0Z" fill="#f6efdf" stroke="#304a3a" strokeWidth="4" />
        <path d="M10 18 L40 44 L75 18 L110 44 L140 18 M22 46 L50 66 L75 46 L100 66 L128 46" fill="none" stroke="#b96943" strokeWidth="4" strokeLinecap="round" />
        <path d="M-6 0 H156" stroke="#304a3a" strokeWidth="6" strokeLinecap="round" />
      </g>
      <path d="M0 330 Q220 300 460 326 T800 318 V360 H0Z" fill="#304a3a" opacity="0.92" />
    </svg>
  )
}
