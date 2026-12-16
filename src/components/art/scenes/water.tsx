import { Birds, Grain, Hills, Sky, Sun, Vignette } from '../primitives'
import { palettes } from '../palettes'

/** Morning mist, a working pump, and rings that mean the water is clean. */
export function WaterScene({ id }: { id: string }) {
  const p = palettes.water
  return (
    <>
      <Sky id={id} palette={p} />
      <Sun id={id} x={470} y={104} r={32} color={p.sun} />
      <Hills palette={p} />
      <Birds x={168} y={96} color={p.ink} />

      {/* Standing water at the foot of the scene. */}
      <path d="M0 300C150 290 330 308 500 300S610 296 640 300V360H0Z" fill={p.near} opacity="0.55" />
      <g stroke={p.paper} strokeWidth="2" opacity="0.4" fill="none">
        <path d="M60 324q40-6 80 0" />
        <path d="M420 336q46-7 92 0" />
        <path d="M220 348q36-5 72 0" />
      </g>

      {/* Reeds, left. */}
      <g stroke={p.near} strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M96 302q-4-34 2-58" />
        <path d="M112 304q2-28 10-46" />
        <path d="M128 304q-6-26-2-40" />
      </g>
      <g fill={p.mid}>
        <ellipse cx="99" cy="240" rx="4" ry="12" />
        <ellipse cx="123" cy="256" rx="4" ry="10" />
      </g>

      {/* Pump. */}
      <g stroke={p.ink} strokeWidth="7" fill="none" strokeLinecap="round">
        <path d="M300 300V206" />
        <path d="M300 206h30" />
        <path d="M300 236l-26-12" />
      </g>
      <rect x="292" y="196" width="44" height="12" rx="5" fill={p.accent} />
      <path d="M334 214q8 18 4 30" stroke={p.accent} strokeWidth="6" fill="none" strokeLinecap="round" />

      {/* Rings where the water lands. */}
      <g fill="none" stroke={p.paper} strokeWidth="2.2" opacity="0.65">
        <ellipse cx="338" cy="306" rx="12" ry="4" />
        <ellipse cx="338" cy="306" rx="26" ry="8" opacity="0.55" />
        <ellipse cx="338" cy="306" rx="42" ry="13" opacity="0.35" />
      </g>

      <Grain id={id} />
      <Vignette id={id} />
    </>
  )
}
