import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CampaignView } from '@/components/CampaignView'
import { PartnerView } from '@/components/PartnerView'
import { DecorShell } from '@/components/decor/DecorShell'
import { campaigns, getCampaign } from '@/lib/campaigns'

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return campaigns.map((campaign) => ({ slug: campaign.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const campaign = getCampaign(slug)

  if (!campaign) {
    return { title: 'Campaign not found' }
  }

  return {
    title: campaign.title,
    description: campaign.summary,
    alternates: { canonical: `/c/${campaign.slug}` },
    openGraph: {
      type: 'article',
      title: campaign.title,
      description: campaign.summary,
      url: `/c/${campaign.slug}`,
    },
  }
}

export default async function CampaignPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const campaign = getCampaign(slug)

  if (!campaign) {
    notFound()
  }

  return (
    <DecorShell variant="campaign">
      {campaign.kind === 'partner' ? (
        <PartnerView campaign={campaign} />
      ) : (
        <CampaignView campaign={campaign} />
      )}
    </DecorShell>
  )
}
