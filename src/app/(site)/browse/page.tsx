import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ApplyCta } from '@/components/ApplyCta'
import { BrowseList } from '@/components/BrowseList'
import { DecorShell } from '@/components/decor/DecorShell'

export const metadata: Metadata = {
  title: 'Browse causes',
  description:
    'Verified fundraising pages for real causes. Every campaign is checked by a person before it goes live.',
  alternates: { canonical: '/browse' },
}

export default function BrowsePage() {
  return (
    <DecorShell variant="browse">
      <section className="border-b border-rule bg-sand/40">
        <div className="wrap py-12 lg:py-16">
          <p className="eyebrow">Browse</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            Causes asking for help today.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Each page is built with the organiser and checked before it is
            published. Every donation is collected and tracked here.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ApplyCta className="btn btn-primary" source="browse" />
            <Link href="/safety" className="btn btn-ghost">
              How we verify causes
            </Link>
          </div>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-rule bg-paper">
            <Image
              src="/images/market.jpg"
              alt="Produce arranged in baskets at a market"
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 70rem, 100vw"
              priority
              className="h-40 w-full object-cover sm:h-56 lg:h-60"
            />
            <figcaption className="border-t border-rule px-3 py-2 text-[0.6875rem] text-muted">
              Illustrative photo · StockSnap · CC0
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="wrap py-10 lg:py-14">
        <BrowseList />
      </div>
    </DecorShell>
  )
}
