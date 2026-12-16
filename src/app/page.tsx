import type { Metadata } from 'next'
import Link from 'next/link'
import { CampaignCard } from '@/components/CampaignCard'
import { HomeHero } from '@/components/home/HomeHero'
import { HomeSteps } from '@/components/home/HomeSteps'
import { campaigns, featured } from '@/lib/campaigns'

export const metadata: Metadata = {
  title: 'Give People Hope — fundraising pages built to be trusted',
  description:
    'Verified fundraising pages for real causes. Apply, get checked, and collect donations in one place. No percentage is ever taken from a gift.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const others = campaigns.filter((campaign) => campaign.slug !== featured.slug)

  return (
    <>
      <HomeHero />

      <section className="border-y border-rule bg-sand/40">
        <div className="wrap py-12 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Featured appeal</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
                Where help is needed now.
              </h2>
            </div>
            <Link
              href="/browse"
              className="text-sm font-semibold text-green hover:underline"
            >
              All causes →
            </Link>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <CampaignCard campaign={featured} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {others.slice(0, 2).map((campaign) => (
                <CampaignCard key={campaign.slug} campaign={campaign} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-ink">
            More causes, all checked.
          </h2>
          <Link
            href="/browse"
            className="text-sm font-semibold text-green hover:underline"
          >
            Browse all →
          </Link>
        </div>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.slice(2).map((campaign) => (
            <CampaignCard key={campaign.slug} campaign={campaign} />
          ))}
        </div>
      </section>

      <div className="border-t border-rule">
        <HomeSteps />
      </div>

      <section className="bg-green-deep">
        <div className="wrap flex flex-col items-start gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold text-paper sm:text-4xl">
              Have a cause that needs a page?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/70">
              Tell us who is accountable, what the money buys, and how people can
              check it. We build the rest.
            </p>
          </div>
          <Link href="/apply" className="btn btn-amber">
            Start a fundraiser
          </Link>
        </div>
      </section>
    </>
  )
}
