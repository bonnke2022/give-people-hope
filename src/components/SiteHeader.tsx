import Link from 'next/link'
import { featured } from '@/lib/campaigns'
import { Mark } from './Mark'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Give People Hope — home"
        >
          <Mark className="h-9 w-9 shrink-0" />
          <span className="hidden font-display text-[1.0625rem] font-semibold leading-none tracking-tight text-ink min-[380px]:inline">
            Give People Hope
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          <Link href="/browse" className="text-sm font-medium text-muted hover:text-green">
            Browse causes
          </Link>
          <Link href="/#how" className="text-sm font-medium text-muted hover:text-green">
            How it works
          </Link>
          <Link href="/safety" className="text-sm font-medium text-muted hover:text-green">
            Trust &amp; safety
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/browse" className="text-sm font-medium text-muted hover:text-green lg:hidden">
            Browse
          </Link>
          <Link
            href="/apply"
            className="btn btn-ghost hidden px-4 py-2.5 text-sm sm:inline-flex"
          >
            Start a fundraiser
          </Link>
          <Link
            href={`/c/${featured.slug}/donate`}
            className="btn btn-primary px-4 py-2.5 text-sm"
          >
            Donate
          </Link>
        </div>
      </div>
    </header>
  )
}
