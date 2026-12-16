'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { Mark } from '@/components/Mark'
import { CloseIcon } from './AdminIcons'
import { AdminNavItems } from './AdminNavItems'

type Props = {
  open: boolean
  onClose: () => void
}

export function AdminMobileDrawer({ open, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Close admin menu"
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-ink/45 backdrop-blur-sm"
      />

      <aside
        id="admin-mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Admin menu"
        className="relative flex h-full w-[min(18rem,85vw)] flex-col bg-green-deep text-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 px-5 py-5">
          <div className="flex items-center gap-2.5">
            <Mark className="h-9 w-9" />
            <div>
              <p className="font-display text-base leading-tight font-semibold">Give People Hope</p>
              <p className="text-xs text-white/60">Review console</p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close admin menu"
            className="rounded-xl p-2 text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <AdminNavItems
          className="flex flex-col gap-1 px-3 py-2"
          onNavigate={onClose}
        />

        <div className="mt-auto px-5 py-5">
          <Link
            href="/"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
          >
            ← Back to main site
          </Link>
        </div>
      </aside>
    </div>
  )
}
