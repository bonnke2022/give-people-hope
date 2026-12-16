'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactElement } from 'react'
import {
  ClipboardIcon,
  DonationIcon,
  GridIcon,
  MegaphoneIcon,
  SettingsIcon,
  UsersIcon,
  type IconProps,
} from './AdminIcons'

type Item = {
  href: string
  label: string
  icon: (props: IconProps) => ReactElement
}

const items: Item[] = [
  { href: '/admin', label: 'Overview', icon: GridIcon },
  { href: '/admin/applications', label: 'Applications', icon: ClipboardIcon },
  { href: '/admin/individuals', label: 'Individuals', icon: UsersIcon },
  { href: '/admin/broadcast', label: 'Broadcast', icon: MegaphoneIcon },
  { href: '/admin/donations', label: 'Donations', icon: DonationIcon },
  { href: '/admin/settings', label: 'Settings', icon: SettingsIcon },
]

type Props = {
  className?: string
  onNavigate?: () => void
}

export function AdminNavItems({ className = '', onNavigate }: Props) {
  const pathname = usePathname()

  function isActive(href: string) {
    if (href === '/admin') return pathname === '/admin'
    return pathname.startsWith(href)
  }

  return (
    <nav className={className} aria-label="Admin sections">
      {items.map(({ href, label, icon: Icon }) => {
        const active = isActive(href)
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
              active
                ? 'bg-white text-green-deep'
                : 'text-white/75 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
