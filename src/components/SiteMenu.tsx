'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { SignOutButton } from './auth/SignOutButton'
import { Mark } from './Mark'
import { CloseIcon, MenuIcon } from './admin/AdminIcons'

type Props = {
  email: string | null
  isAdmin: boolean
}

const siteLinks = [
  { href: '/browse', label: 'Browse causes' },
  { href: '/#how', label: 'How it works' },
  { href: '/safety', label: 'Trust & safety' },
]

export function SiteMenu({ email, isAdmin }: Props) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    closeRef.current?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    function onResize() {
      if (window.innerWidth >= 1024) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  function close() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="site-menu-sheet"
        className="rounded-xl border border-rule bg-white/70 p-2 text-ink transition hover:text-green lg:hidden"
      >
        <MenuIcon className="h-4 w-4" />
      </button>

      {open && typeof document !== 'undefined' ? createPortal(
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="absolute inset-0 h-full w-full bg-ink/45 backdrop-blur-sm"
          />

          <aside
            id="site-menu-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute right-0 top-0 flex h-full w-[78vw] flex-col bg-paper shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-rule px-5 py-5">
              <div className="flex items-center gap-2.5">
                <Mark className="h-9 w-9 shrink-0" />
                <div>
                  <p className="font-display text-base font-semibold leading-tight text-ink">
                    Give People Hope
                  </p>
                  <p className="text-xs text-muted">Menu</p>
                </div>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="rounded-xl p-2 text-muted transition hover:bg-green-soft/50 hover:text-green-deep"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Site menu" className="flex-1 overflow-y-auto px-3 py-5">
              {email ? (
                <div className="mx-2 mb-5 rounded-xl border border-rule bg-sand/60 px-4 py-3">
                  <p className="eyebrow">Signed in as</p>
                  <p className="mt-1 break-all text-sm font-medium text-ink">{email}</p>
                </div>
              ) : null}

              <p className="eyebrow px-2">Explore</p>
              <div className="mt-2 flex flex-col">
                {siteLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={close}
                    className="rounded-xl px-3 py-3 text-base font-medium text-ink transition hover:bg-green-soft/50 hover:text-green-deep"
                  >
                    {link.label}
                  </Link>
                ))}
                {!isAdmin ? (
                  <Link
                    href={email ? '/account' : '/apply'}
                    onClick={close}
                    className="rounded-xl px-3 py-3 text-base font-medium text-ink transition hover:bg-green-soft/50 hover:text-green-deep"
                  >
                    {email ? 'My application' : 'Start a fundraiser'}
                  </Link>
                ) : null}
              </div>

              <div className="my-5 border-t border-rule" />

              <p className="eyebrow px-2">Your account</p>
              <div className="mt-2 flex flex-col">
                {email ? (
                  <>
                    <Link
                      href="/account"
                      onClick={close}
                      className="rounded-xl px-3 py-3 text-base font-semibold text-green-deep transition hover:bg-green-soft/50"
                    >
                      My account
                    </Link>
                    {isAdmin ? (
                      <Link
                        href="/admin"
                        onClick={close}
                        className="rounded-xl px-3 py-3 text-base font-semibold text-green-deep transition hover:bg-green-soft/50"
                      >
                        Admin panel
                      </Link>
                    ) : null}
                    <SignOutButton
                      redirectTo="/"
                      className="rounded-xl px-3 py-3 text-left text-base font-semibold text-muted transition hover:bg-green-soft/50 hover:text-green-deep"
                    />
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={close}
                      className="rounded-xl px-3 py-3 text-base font-semibold text-green-deep transition hover:bg-green-soft/50"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/signup"
                      onClick={close}
                      className="rounded-xl px-3 py-3 text-base font-semibold text-green-deep transition hover:bg-green-soft/50"
                    >
                      Create account
                    </Link>
                  </>
                )}
              </div>
            </nav>

            <div className="border-t border-rule px-5 py-4">
              <p className="text-xs leading-relaxed text-muted">
                Demo build — content is illustrative.
              </p>
            </div>
          </aside>
        </div>,
        document.body
      ) : null}
    </>
  )
}
