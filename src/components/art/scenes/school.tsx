import { Birds, Grain, Hills, Sky, Sun, Vignette } from '../primitives'
import { palettes } from '../palettes'

/** A school roof that keeps the rain out, and shade where the children queue. */
export function SchoolScene({ id }: { id: string }) {
  const p = palettes.school
  return (
    <>
      <Sky id={id} palette={p} />
      <Sun id={id} x={118} y={86} r={34} color={p.sun} />
      <Hills palette={p} />
      <Birds x={452} y={92} color={p.ink} />

      <ellipse cx="330" cy="298" rx="168" ry="16" fill={p.near} opacity="0.16" />
      <rect x="206" y="212" width="252" height="84" fill={p.paper} />
      <path d="M192 212L332 166 472 212Z" fill={p.accent} opacity="0.85" />
      <path d="M192 212h280" stroke={p.ink} strokeWidth="4" opacity="0.6" />

      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={226 + i * 56}
          y="232"
          width="38"
          height="34"
          fill={p.skyBottom}
          stroke={p.near}
          strokeWidth="2"
          opacity="0.9"
        />
      ))}
      <rect x="316" y="252" width="34" height="44" fill={p.ink} />
      <path d="M318 300h30l10 26h-50z" fill={p.accent} opacity="0.18" />

      {/* One tree, for shade and scale. */}
      <g>
        <path d="M126 300q-3-30 6-52" stroke={p.near} strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="132" cy="238" r="30" fill={p.near} opacity="0.55" />
        <circle cx="106" cy="250" r="20" fill={p.mid} />
        <circle cx="158" cy="252" r="18" fill={p.mid} />
      </g>

      <Grain id={id} />
      <Vignette id={id} />
    </>
  )
}
