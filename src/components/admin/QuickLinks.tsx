import Link from 'next/link'
import type { ReactElement } from 'react'
import { ArrowRightIcon } from '@/components/icons/UiIcons'
import {
  ClipboardIcon,
  DonationIcon,
  MegaphoneIcon,
  UsersIcon,
  type IconProps,
} from './AdminIcons'

type LinkItem = {
  href: string
  title: string
  description: string
  tag: string
  icon: (props: IconProps) => ReactElement
}

const links: LinkItem[] = [
  {
    href: '/admin/applications',
    title: 'Applications',
    description: 'Read each cause and move it through manual review.',
    tag: 'Active',
    icon: ClipboardIcon,
  },
  {
    href: '/admin/individuals',
    title: 'Individuals',
    description: 'See who has created an account on Give People Hope.',
    tag: 'Active',
    icon: UsersIcon,
  },
  {
    href: '/admin/broadcast',
    title: 'Broadcast',
    description: 'Planned messages to organisers once email delivery is ready.',
    tag: 'Planned',
    icon: MegaphoneIcon,
  },
  {
    href: '/admin/donations',
    title: 'Donations',
    description: 'In-house giving records will appear here after payments are connected.',
    tag: 'Planned',
    icon: DonationIcon,
  },
]

export function QuickLinks() {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold">Go to a section</h2>
      <p className="mt-1 text-sm text-muted">The review console keeps every job one click away.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {links.map(({ href, title, description, tag, icon: Icon }) => (
          <Link key={href} href={href} className="admin-card group flex flex-col p-5 transition hover:border-green/30">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-soft text-green">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-[11px] font-medium tracking-[0.08em] text-muted uppercase">
                {tag}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{description}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-green">
              Open
              <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
