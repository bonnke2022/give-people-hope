import Link from 'next/link'
import { Mark } from './Mark'
import { site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-green-deep text-paper">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Mark className="h-9 w-9 shrink-0" />
              <span className="font-display text-lg font-semibold tracking-tight">
                {site.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/70">
              {site.tagline} Every cause is checked by a person before it goes
              live, and the money settles in the cause’s own account.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/70">
              Give
            </p>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link href="/browse" className="text-paper/80 hover:text-white">
                  Browse causes
                </Link>
              </li>
              <li>
                <Link href="/apply" className="text-paper/80 hover:text-white">
                  Start a fundraiser
                </Link>
              </li>
              <li>
                <Link href="/#how" className="text-paper/80 hover:text-white">
                  How it works
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/70">
              Trust
            </p>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link href="/safety" className="text-paper/80 hover:text-white">
                  Trust &amp; safety
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${site.safetyEmail}`}
                  className="text-paper/80 hover:text-white"
                >
                  Report a concern
                </a>
              </li>
              <li>
                <Link href="/apply#requirements" className="text-paper/80 hover:text-white">
                  Who can apply
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-paper/15 pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-paper/60">
            {site.name} builds and hosts fundraising pages. Donations are
            processed by each cause’s own payment provider and settle directly
            into that cause’s account. We never hold, route or pay out donor
            money, and we do not take a percentage of donations.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-paper/70">
            <p>© {new Date().getFullYear()} {site.name}</p>
            <p>Demo build — content on this site is illustrative.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
