import { Grain, Sky, Vignette } from '../primitives'
import { palettes } from '../palettes'

const spines = ['#8A6A45', '#B4762A', '#6E9A82', '#A8C6B2', '#5E7F66', '#D98A24']

/** Afternoon light through a tall window, shelves, one book left open. */
export function LibraryScene({ id }: { id: string }) {
  const p = palettes.library
  return (
    <>
      <Sky id={id} palette={p} />
      <rect y="248" width="640" height="112" fill={p.near} opacity="0.16" />

      {/* Window: the only bright thing in the room. */}
      <g>
        <rect x="428" y="38" width="146" height="176" rx="6" fill={p.skyBottom} />
        <rect x="428" y="38" width="146" height="176" rx="6" fill={p.accent} opacity="0.14" />
        <g stroke={p.near} strokeWidth="2.5" opacity="0.55">
          <line x1="501" y1="38" x2="501" y2="214" />
          <line x1="428" y1="126" x2="574" y2="126" />
        </g>
        <polygon points="428,214 574,214 610,360 356,360" fill={p.accent} opacity="0.1" />
      </g>

      {/* Shelves, left. */}
      <g>
        <rect x="58" y="70" width="152" height="216" fill={p.near} opacity="0.9" />
        <rect x="70" y="82" width="128" height="192" fill={p.paper} />
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            <rect x="70" y={132 + row * 47} width="128" height="4" fill={p.near} opacity="0.55" />
            {spines.map((fill, b) => (
              <rect
                key={b}
                x={78 + b * 19}
                y={132 + row * 47 - (26 + ((b * 7 + row * 5) % 12))}
                width="12"
                height={26 + ((b * 7 + row * 5) % 12)}
                rx="1"
                fill={fill}
                opacity="0.85"
              />
            ))}
          </g>
        ))}
      </g>

      {/* Table and an open book. */}
      <g>
        <rect x="248" y="270" width="204" height="9" rx="3" fill={p.near} />
        <rect x="266" y="279" width="7" height="58" fill={p.near} opacity="0.8" />
        <rect x="428" y="279" width="7" height="58" fill={p.near} opacity="0.8" />
        <g transform="translate(300 236)">
          <path d="M0 12q24-11 46 0v22q-22-9-46 0z" fill={p.paper} stroke={p.near} strokeWidth="1.6" />
          <path d="M46 12q24-11 46 0v22q-22-9-46 0z" fill={p.paper} stroke={p.near} strokeWidth="1.6" />
          <line x1="46" y1="12" x2="46" y2="34" stroke={p.near} strokeWidth="1.6" />
          <g stroke={p.accent} strokeWidth="1.2" opacity="0.5">
            <line x1="10" y1="20" x2="34" y2="18" />
            <line x1="10" y1="26" x2="30" y2="24" />
            <line x1="58" y1="18" x2="82" y2="20" />
            <line x1="58" y1="24" x2="78" y2="26" />
          </g>
        </g>
      </g>

      <Grain id={id} />
      <Vignette id={id} />
    </>
  )
}
