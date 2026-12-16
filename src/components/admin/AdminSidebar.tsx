'use client'

import Link from 'next/link'
import { Mark } from '@/components/Mark'
import { AdminNavItems } from './AdminNavItems'

/** Desktop-only sidebar. Mobile uses AdminMobileDrawer. */
export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-green-deep/30 bg-green-deep text-white lg:flex">
      <div className="flex items-center gap-2.5 px-5 py-6">
        <Mark className="h-9 w-9" />
        <div>
          <p className="font-display text-lg leading-tight font-semibold">Give People Hope</p>
          <p className="text-xs text-white/60">Review console</p>
        </div>
      </div>

      <AdminNavItems className="mt-1 flex flex-col gap-1 px-3" />

      <div className="mt-auto px-5 py-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
        >
          ← Back to main site
        </Link>
      </div>
    </aside>
  )
}
