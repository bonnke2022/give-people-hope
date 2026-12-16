import { Mark } from '@/components/Mark'
import type { Campaign } from '@/lib/campaigns'
import { DonationForm } from './DonationForm'

type Props = {
  campaign: Campaign
  defaultAmount: number | null
  causeName: string
}

export function CheckoutCard({ campaign, defaultAmount, causeName }: Props) {
  const isDemo = campaign.kind === 'managed' && campaign.demo

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-rule bg-sand/50 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <Mark className="h-7 w-7" />
          <p className="text-sm font-semibold text-ink">Secure checkout</p>
          {isDemo ? (
            <span className="ml-auto rounded-full bg-ink px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-paper">
              Demo
            </span>
          ) : null}
        </div>
      </div>

      <div className="border-b border-rule px-5 pb-5 pt-6">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
          You are giving to
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold leading-snug text-ink">
          {campaign.title}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {causeName} · {campaign.location}
        </p>
      </div>

      <DonationForm
        slug={campaign.slug}
        currency={campaign.currency}
        causeName={causeName}
        defaultAmount={defaultAmount}
      />
    </div>
  )
}
