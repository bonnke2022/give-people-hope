import Link from 'next/link'
import { CampaignMedia } from '@/components/campaign/CampaignMedia'
import { Progress } from './Progress'
import {
  campaignHref,
  type Campaign,
  type ManagedCampaign,
  type PartnerCampaign,
} from '@/lib/campaigns'
import { formatMoney, percentRaised } from '@/lib/money'

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  if (campaign.kind === 'partner') {
    return <PartnerCard campaign={campaign} />
  }

  return <ManagedCard campaign={campaign} />
}

function PartnerCard({ campaign }: { campaign: PartnerCampaign }) {
  return (
    <article className="card group overflow-hidden">
      <Link
        href={campaignHref(campaign.slug)}
        className="block focus-visible:outline-offset-0"
      >
        <div className="relative aspect-[16/9] overflow-hidden">
          <CampaignMedia
            campaign={campaign}
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-green-deep backdrop-blur">
            {campaign.category}
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-green-deep/85 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-paper backdrop-blur">
            Partner
          </span>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-muted">{campaign.location}</p>
          <h3 className="mt-1.5 text-xl leading-snug text-ink">{campaign.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {campaign.summary}
          </p>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-rule pt-4">
            <p className="text-sm font-semibold text-green-deep">
              Partner appeal
            </p>
            <p className="text-sm font-semibold text-green group-hover:underline">
              Donate direct →
            </p>
          </div>
        </div>
      </Link>
    </article>
  )
}

function ManagedCard({ campaign }: { campaign: ManagedCampaign }) {
  const pct = percentRaised(campaign)

  return (
    <article className="card group overflow-hidden">
      <Link
        href={campaignHref(campaign.slug)}
        className="block focus-visible:outline-offset-0"
      >
        <div className="relative aspect-[16/9] overflow-hidden">
          <CampaignMedia
            campaign={campaign}
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-green-deep backdrop-blur">
            {campaign.category}
          </span>
          {campaign.demo && (
            <span className="absolute right-4 top-4 rounded-full bg-ink/75 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-paper backdrop-blur">
              Sample
            </span>
          )}
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-muted">{campaign.location}</p>
          <h3 className="mt-1.5 text-xl leading-snug text-ink">{campaign.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {campaign.summary}
          </p>

          <div className="mt-5">
            <Progress
              value={pct}
              label={`${pct}% of ${formatMoney(campaign.goal, campaign.currency)} raised`}
            />
            <div className="mt-2 flex items-baseline justify-between gap-3 text-sm">
              <p className="font-semibold text-ink">
                {formatMoney(campaign.raised, campaign.currency)}{' '}
                <span className="font-normal text-muted">
                  of {formatMoney(campaign.goal, campaign.currency)}
                </span>
              </p>
              <p className="shrink-0 text-xs text-muted">
                {campaign.daysLeft} days left
              </p>
            </div>
            <p className="mt-1 text-xs text-muted">
              {campaign.donors} donors · {pct}% funded
            </p>
          </div>
        </div>
      </Link>
    </article>
  )
}
