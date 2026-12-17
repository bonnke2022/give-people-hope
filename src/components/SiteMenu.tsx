'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { SignOutButton } from './auth/SignOutButton'
import { CloseIcon, MenuIcon } from './admin/AdminIcons'

type Props = {
  email: string | null
  isAdmin: boolean
}

const links = [
  { href: '/browse', label: 'Browse causes' },
  { href: '/#how', label: 'How it works' },
  { href: '/safety', label: 'Trust & safety' },
  { href: '/apply', label: 'Start a fundraiser' },
]

export function SiteMenu({ email, isAdmin }: Props) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const wrapRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node
      if (wrapRef.current && !wrapRef.current.contains(target)) setOpen(false)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="site-menu-panel"
        className="rounded-xl border border-rule bg-white/70 p-2 text-ink transition hover:text-green"
      >
        {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
      </button>

      {open && (
        <div
          id="site-menu-panel"
          className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(19rem,calc(100vw-2rem))] rounded-2xl border border-rule bg-paper p-2 shadow-[0_18px_50px_rgba(24,33,28,0.12)]"
        >
          <nav aria-label="Site menu" className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-green-soft/40 hover:text-green-deep"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="my-2 border-t border-rule" />

          {email ? (
            <div className="px-3 py-2">
              <p className="eyebrow">Signed in as</p>
              <p className="mt-1 break-all text-sm font-medium text-ink">{email}</p>
              <div className="mt-3 flex flex-col gap-1">
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-2 py-2 text-sm font-semibold text-green-deep transition hover:bg-green-soft/40"
                >
                  My account
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-2 py-2 text-sm font-semibold text-green-deep transition hover:bg-green-soft/40"
                  >
                    Admin panel
                  </Link>
                )}
                <SignOutButton
                  redirectTo="/"
                  className="rounded-xl px-2 py-2 text-left text-sm font-semibold text-muted transition hover:bg-green-soft/40 hover:text-green-deep"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-1 px-1 pb-1">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-2 text-sm font-semibold text-green-deep transition hover:bg-green-soft/40"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-2 text-sm font-semibold text-green-deep transition hover:bg-green-soft/40"
              >
                Create account
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
