import type { Palette } from './palettes'

type Id = { id: string }

/** Sky, halo and paper grain — the shared light of every scene. */
export function Sky({ id, palette }: Id & { palette: Palette }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.skyTop} />
          <stop offset="0.52" stopColor={palette.skyMid} />
          <stop offset="1" stopColor={palette.skyBottom} />
        </linearGradient>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor={palette.sun} stopOpacity="0.5" />
          <stop offset="0.55" stopColor={palette.sun} stopOpacity="0.14" />
          <stop offset="1" stopColor={palette.sun} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-vignette`} cx="50%" cy="46%" r="72%">
          <stop offset="0.6" stopColor="#2A2418" stopOpacity="0" />
          <stop offset="1" stopColor="#2A2418" stopOpacity="0.09" />
        </radialGradient>
        <filter id={`${id}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="640" height="360" fill={`url(#${id}-sky)`} />
    </>
  )
}

export function Sun({
  id,
  x,
  y,
  r,
  color,
}: Id & { x: number; y: number; r: number; color: string }) {
  return (
    <>
      <circle cx={x} cy={y} r={r * 4.2} fill={`url(#${id}-halo)`} />
      <circle cx={x} cy={y} r={r} fill={color} opacity="0.92" />
      <circle cx={x} cy={y} r={r * 0.72} fill="#FFF6E4" opacity="0.22" />
    </>
  )
}

/** Three soft ridges. No outlines, no detail — distance does the work. */
export function Hills({ palette }: { palette: Palette }) {
  return (
    <>
      <path
        d="M0 228C84 204 150 246 244 234S430 202 522 224 604 244 640 232V360H0Z"
        fill={palette.far}
        opacity="0.62"
      />
      <path
        d="M0 268C104 242 196 288 306 272S500 244 640 266V360H0Z"
        fill={palette.mid}
        opacity="0.72"
      />
      <path
        d="M0 312C140 292 252 330 382 318S560 296 640 310V360H0Z"
        fill={palette.near}
      />
    </>
  )
}

export function Ground({ palette }: { palette: Palette }) {
  return (
    <>
      <path d="M0 300C160 286 320 306 480 300S600 294 640 298V360H0Z" fill={palette.near} />
      <path d="M0 330C180 320 360 336 640 326V360H0Z" fill={palette.mid} opacity="0.5" />
    </>
  )
}

export function Grain({ id }: Id) {
  return (
    <rect
      width="640"
      height="360"
      filter={`url(#${id}-grain)`}
      opacity="0.05"
      style={{ mixBlendMode: 'multiply' }}
    />
  )
}

export function Vignette({ id }: Id) {
  return <rect width="640" height="360" fill={`url(#${id}-vignette)`} />
}

/** A thin, handwritten-feeling bird. Used sparingly for air and scale. */
export function Birds({ x, y, color, scale = 1 }: { x: number; y: number; color: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.5">
      <path d="M0 0q6-5 12 0q6-5 12 0" />
      <path d="M34 12q5-4 10 0q5-4 10 0" />
    </g>
  )
}
