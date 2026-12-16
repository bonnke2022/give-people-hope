import { Grain, Sky, Vignette } from '../primitives'
import { palettes } from '../palettes'

/** Calm, clinical, non-graphic: warm light through an arch, a steady line. */
export function SurgeryScene({ id }: { id: string }) {
  const p = palettes.surgery
  return (
    <>
      <Sky id={id} palette={p} />
      <rect y="252" width="640" height="108" fill={p.near} opacity="0.12" />

      {/* Arched window, the way hospital corridors catch afternoon sun. */}
      <g>
        <path d="M452 250V150a58 58 0 0 1 116 0v100z" fill={p.skyBottom} />
        <path d="M452 250V150a58 58 0 0 1 116 0v100z" fill={p.accent} opacity="0.12" />
        <g stroke={p.near} strokeWidth="2.2" opacity="0.5" fill="none">
          <line x1="510" y1="92" x2="510" y2="250" />
          <line x1="452" y1="176" x2="568" y2="176" />
        </g>
        <polygon points="452,250 568,250 604,360 412,360" fill={p.accent} opacity="0.09" />
      </g>

      {/* The line that matters: steady. */}
      <g transform="translate(84 196)" fill="none" stroke={p.accent} strokeWidth="3" strokeLinecap="round">
        <path d="M0 40h58l12-30 14 58 12-28h44" />
        <path d="M214 40h52" opacity="0.5" />
      </g>

      {/* A small heart, drawn in one line. */}
      <g transform="translate(378 214) scale(2.1)" fill="none" stroke={p.ink} strokeWidth="1.6" opacity="0.75">
        <path d="M0 6c0-5 7-5 7-1 0-4 7-4 7 1 0 5-7 9-7 9s-7-4-7-9z" />
      </g>

      <Grain id={id} />
      <Vignette id={id} />
    </>
  )
}
