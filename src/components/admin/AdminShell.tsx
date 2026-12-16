'use client'

import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { AdminMobileDrawer } from './AdminMobileDrawer'
import { AdminSidebar } from './AdminSidebar'
import { AdminTopbar } from './AdminTopbar'

type Props = {
  email: string | null
  children: React.ReactNode
}

export function AdminShell({ email, children }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const openMenu = useCallback(() => setMenuOpen(true), [])

  useEffect(() => {
    closeMenu()
  }, [pathname, closeMenu])

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') closeMenu()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, closeMenu])

  return (
    <div className="admin-shell flex min-h-screen">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-green-deep"
      >
        Skip to admin content
      </a>

      <AdminSidebar />
      <AdminMobileDrawer open={menuOpen} onClose={closeMenu} />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar email={email} menuOpen={menuOpen} onMenuClick={openMenu} />
        <main id="admin-main" className="flex-1 px-4 py-6 sm:px-5 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
