import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DecorShell } from '@/components/decor/DecorShell'
import { CheckoutCard } from '@/components/donation/CheckoutCard'
import { campaignHref, getCampaign } from '@/lib/campaigns'

type Params = { slug: string }
type Search = { amount?: string | string[] }

export const metadata: Metadata = {
  title: 'Checkout',
  robots: { index: false, follow: false },
}

export default async function DonatePage({
  params,
  searchParams,
}: {
  params: Promise<Params>
  searchParams: Promise<Search>
}) {
  const { slug } = await params
  const campaign = getCampaign(slug)

  if (!campaign) {
    notFound()
  }

  const sp = await searchParams
  const raw = Array.isArray(sp.amount) ? sp.amount[0] : sp.amount
  const parsed = Number(raw)
  const defaultAmount =
    Number.isFinite(parsed) && parsed >= 1 ? Math.round(parsed) : null

  const causeName =
    campaign.kind === 'partner' ? campaign.partner.name : campaign.organiser.name

  return (
    <DecorShell variant="checkout">
      <div className="wrap flex justify-center py-10 lg:py-14">
      <div className="w-full max-w-lg">
        <Link
          href={campaignHref(campaign.slug)}
          className="text-sm font-medium text-muted hover:text-green"
        >
          ← Back to the campaign
        </Link>

        <div className="mt-4">
          <CheckoutCard
            campaign={campaign}
            defaultAmount={defaultAmount}
            causeName={causeName}
          />
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted">
          Donations are collected on GivePeopleHope and tracked to this appeal. We do not take a percentage from gifts.
        </p>
        <div className="mt-2 text-center">
          <Link
            href="/safety"
            className="text-xs font-semibold text-green hover:underline"
          >
            How donations are protected →
          </Link>
        </div>
      </div>
      </div>
    </DecorShell>
  )
}
