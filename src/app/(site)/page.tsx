import type { Metadata } from 'next'
import Link from 'next/link'
import { CampaignCard } from '@/components/CampaignCard'
import { ApplyCta } from '@/components/ApplyCta'
import { DecorShell } from '@/components/decor/DecorShell'
import { HomeAtmosphere } from '@/components/home/HomeAtmosphere'
import { HomeBento } from '@/components/home/HomeBento'
import { HomeHero } from '@/components/home/HomeHero'
import { HomeImpact } from '@/components/home/HomeImpact'
import { HomeSteps } from '@/components/home/HomeSteps'
import { campaigns, featured } from '@/lib/campaigns'

export const metadata: Metadata = {
  title: 'Give People Hope - fundraising pages built to be trusted',
  description:
    'Verified fundraising pages for real causes. Apply, get checked, and collect donations in one place. No percentage is ever taken from a gift.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const others = campaigns.filter((campaign) => campaign.slug !== featured.slug)
  const impactCampaign = others.find((campaign) => campaign.kind === 'managed')

  return (
    <>
      <DecorShell variant="home">
        <HomeHero campaign={featured} />
      </DecorShell>

      {impactCampaign && impactCampaign.kind === 'managed' ? (
        <HomeImpact campaign={impactCampaign} />
      ) : null}

      <section className="border-b border-rule bg-paper">
        <div className="wrap py-14 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="eyebrow">More causes</p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
                Real needs, clearly told.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Every page here is checked before it asks for anything.
              </p>
            </div>
            <Link
              href="/browse"
              className="text-sm font-medium text-ink underline decoration-green decoration-2 underline-offset-4 hover:text-green"
            >
              Browse all causes
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((campaign) => (
              <CampaignCard key={campaign.slug} campaign={campaign} />
            ))}
          </div>
        </div>
      </section>

      <div className="border-b border-rule">
        <HomeSteps />
      </div>

      <HomeAtmosphere />

      <HomeBento />

      <section className="border-b border-rule bg-sand">
        <div className="wrap flex flex-col items-start gap-8 py-16 sm:flex-row sm:items-end sm:justify-between lg:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">For organisers</p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
              Have a cause that needs a page people can trust?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Tell us who is accountable, what the money buys, and how people can
              check it. We build the rest.
            </p>
          </div>
          <ApplyCta className="btn btn-primary shrink-0" source="home-organiser" />
        </div>
      </section>
    </>
  )
}
