'use client'

import { Mark } from '@/components/Mark'
import { SignOutButton } from '@/components/auth/SignOutButton'
import { MenuIcon } from './AdminIcons'

type Props = {
  email: string | null
  menuOpen: boolean
  onMenuClick: () => void
}

export function AdminTopbar({ email, menuOpen, onMenuClick }: Props) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-rule bg-[#f6f5f1]/90 px-4 backdrop-blur sm:px-5 lg:px-8">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open admin menu"
          aria-controls="admin-mobile-nav"
          aria-expanded={menuOpen}
          className="rounded-xl border border-rule bg-white/70 p-2 text-ink lg:hidden"
        >
          <MenuIcon className="h-4 w-4" />
        </button>
        <Mark className="h-8 w-8 lg:hidden" />
        <span className="font-display text-lg font-semibold lg:hidden">Admin</span>

        <div className="hidden lg:block">
          <p className="text-xs font-medium tracking-[0.08em] text-muted uppercase">
            Give People Hope
          </p>
          <p className="font-display text-lg font-semibold">Review console</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {email ? (
          <span className="hidden max-w-[16rem] truncate text-sm text-muted sm:block">{email}</span>
        ) : null}
        <SignOutButton redirectTo="/login" className="btn btn-ghost px-2.5 py-1.5 text-xs" />
      </div>
    </header>
  )
}
