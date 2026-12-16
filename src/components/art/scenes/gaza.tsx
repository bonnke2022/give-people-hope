import { Birds, Grain, Sky, Sun, Vignette } from '../primitives'
import { palettes } from '../palettes'

/**
 * Symbol, not footage. A low sun over dunes and an olive tree — the oldest
 * image of survival in that landscape. We do not fabricate war photography.
 */
export function GazaScene({ id }: { id: string }) {
  const p = palettes.gaza
  return (
    <>
      <Sky id={id} palette={p} />
      <Sun id={id} x={330} y={196} r={46} color={p.sun} />
      <Birds x={206} y={104} color={p.ink} scale={1.1} />

      <path d="M0 258C120 232 210 264 330 256S540 226 640 250V360H0Z" fill={p.far} opacity="0.55" />
      <path d="M0 292C140 268 260 306 400 296S560 274 640 288V360H0Z" fill={p.mid} opacity="0.75" />
      <path d="M0 330C170 314 340 342 510 330S620 322 640 326V360H0Z" fill={p.near} />

      {/* Olive tree, left third. */}
      <g>
        <path d="M150 330q-6-46 4-78m-4 44-18-22m18 34 22-26" stroke={p.ink} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <g fill={p.near} opacity="0.9">
          <ellipse cx="152" cy="238" rx="46" ry="26" />
          <ellipse cx="118" cy="252" rx="30" ry="18" />
          <ellipse cx="188" cy="252" rx="28" ry="17" />
        </g>
        <g fill={p.mid} opacity="0.75">
          <ellipse cx="146" cy="226" rx="30" ry="15" />
          <ellipse cx="180" cy="236" rx="20" ry="11" />
        </g>
      </g>

      <ellipse cx="330" cy="332" rx="120" ry="12" fill={p.accent} opacity="0.14" />
      <Grain id={id} />
      <Vignette id={id} />
    </>
  )
}
