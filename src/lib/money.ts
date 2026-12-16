import type { Currency, ManagedCampaign } from './campaigns'

export function formatMoney(amount: number, currency: Currency): string {
  return new Intl.NumberFormat(currency === 'NGN' ? 'en-NG' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function currencySymbol(currency: Currency): string {
  return currency === 'NGN' ? '₦' : '$'
}

export function percentRaised(
  campaign: Pick<ManagedCampaign, 'goal' | 'raised'>
): number {
  if (campaign.goal <= 0) return 0
  return Math.min(100, Math.round((campaign.raised / campaign.goal) * 100))
}

export function remaining(
  campaign: Pick<ManagedCampaign, 'goal' | 'raised'>
): number {
  return Math.max(0, campaign.goal - campaign.raised)
}
