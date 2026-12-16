export type IconProps = { className?: string }

const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
} as const

export function GridIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  )
}

export function ClipboardIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V3h6v1" />
      <path d="M9 10h6M9 14h6M9 18h3" />
    </svg>
  )
}

export function UsersIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <path d="M16 5.6a3 3 0 0 1 0 5.8" />
      <path d="M18 20a6 6 0 0 0-3-5.2" />
    </svg>
  )
}

export function MegaphoneIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M4 10v4a2 2 0 0 0 2 2h2l8 4V4L8 8H6a2 2 0 0 0-2 2Z" />
      <path d="M18 9a3 3 0 0 1 0 6" />
    </svg>
  )
}

export function DonationIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z" />
      <path d="M12 9v6M9.5 12h5" />
    </svg>
  )
}

export function SettingsIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
    </svg>
  )
}

export function MenuIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}
