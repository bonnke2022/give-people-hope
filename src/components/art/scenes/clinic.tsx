import { Birds, Grain, Hills, Sky, Sun, Vignette } from '../primitives'
import { palettes } from '../palettes'

/** A clinic at first light: the rooftop array already working, one window lit. */
export function ClinicScene({ id }: { id: string }) {
  const p = palettes.clinic
  return (
    <>
      <Sky id={id} palette={p} />
      <Sun id={id} x={494} y={92} r={36} color={p.sun} />
      <Hills palette={p} />
      <Birds x={168} y={104} color={p.ink} />

      <ellipse cx="320" cy="300" rx="150" ry="16" fill={p.near} opacity="0.18" />
      <rect x="232" y="198" width="180" height="96" fill={p.paper} />
      <rect x="226" y="192" width="192" height="8" rx="3" fill={p.ink} />
      <rect x="306" y="252" width="30" height="42" fill={p.ink} />
      <g>
        <circle cx="272" cy="228" r="20" fill={p.accent} opacity="0.16" />
        <rect x="262" y="216" width="20" height="24" fill={p.accent} opacity="0.9" />
        <circle cx="376" cy="228" r="20" fill={p.accent} opacity="0.16" />
        <rect x="366" y="216" width="20" height="24" fill={p.accent} opacity="0.9" />
      </g>

      {/* Solar array on the left, angled toward the light. */}
      <g transform="translate(96 224)">
        <g fill="#1E3A44">
          <polygon points="0,26 44,10 56,26 12,42" />
          <polygon points="60,20 104,4 116,20 72,36" />
        </g>
        <g stroke="#5C7B84" strokeWidth="1">
          <line x1="14" y1="22" x2="26" y2="38" />
          <line x1="28" y1="17" x2="40" y2="33" />
          <line x1="74" y1="16" x2="86" y2="32" />
          <line x1="88" y1="11" x2="100" y2="27" />
        </g>
        <g stroke={p.ink} strokeWidth="2.4" strokeLinecap="round">
          <line x1="28" y1="38" x2="28" y2="56" />
          <line x1="88" y1="32" x2="88" y2="56" />
          <line x1="20" y1="56" x2="36" y2="56" />
          <line x1="80" y1="56" x2="96" y2="56" />
        </g>
      </g>

      <Grain id={id} />
      <Vignette id={id} />
    </>
  )
}
