import Image from 'next/image'
import { CampaignArt } from '@/components/art'
import type { Campaign } from '@/lib/campaigns'

type Props = {
  campaign: Campaign
  /** Aspect ratio and width live here so photo and illustration match exactly. */
  className?: string
  sizes?: string
  priority?: boolean
}

/**
 * The single image slot for a campaign.
 *
 * A real photograph wins; otherwise we render the illustration. Both are
 * decorative, so the story carries the meaning for screen readers.
 */
export function CampaignMedia({
  campaign,
  className = '',
  sizes = '(min-width: 1024px) 60vw, 100vw',
  priority,
}: Props) {
  if (campaign.photo) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={campaign.photo.src}
          alt={campaign.photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    )
  }

  return (
    <CampaignArt
      category={campaign.category}
      scene={campaign.scene}
      uid={campaign.slug}
      className={`h-full w-full ${className}`}
    />
  )
}

/** Always shown under a photograph. Never hidden in a title attribute. */
export function CreditLine({ campaign }: { campaign: Campaign }) {
  const photo = campaign.photo
  if (!photo) return null

  return (
    <>
      {photo.illustrative && 'Illustrative photo, not this cause. '}
      {photo.credit}
    </>
  )
}
