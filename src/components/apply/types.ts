export type ApplicationDraft = {
  // 1. Who this is for
  organiserType: string
  fullName: string
  email: string
  phone: string
  city: string
  country: string
  relationship: string

  // 2. The cause
  category: string
  causeTitle: string
  causeSummary: string
  fullStory: string
  budgetBreakdown: string
  targetAmount: string
  targetCurrency: string
  deadline: string
  urgencyNotes: string
  causeLocation: string

  // 3. Proof
  proofSummary: string
  proofLinks: string
  beneficiaryConsent: boolean

  // 4. Images
  imageNotes: string
  imageRightsConfirmed: boolean
  photoConsentConfirmed: boolean
  noStockImagesConfirmed: boolean

  // 5. Payout intent (never raw bank details)
  payoutRecipientName: string
  payoutOwnerType: string
  payoutCountry: string
  payoutCurrency: string
  payoutMethodIntent: string
  payoutNotes: string

  // 6. Review
  agreementsConfirmed: boolean

  // Honeypot (kept out of autofill-prone names like "company")
  website: string
}

export const initialDraft: ApplicationDraft = {
  organiserType: '',
  fullName: '',
  email: '',
  phone: '',
  city: '',
  country: '',
  relationship: '',
  category: '',
  causeTitle: '',
  causeSummary: '',
  fullStory: '',
  budgetBreakdown: '',
  targetAmount: '',
  targetCurrency: 'USD',
  deadline: '',
  urgencyNotes: '',
  causeLocation: '',
  proofSummary: '',
  proofLinks: '',
  beneficiaryConsent: false,
  imageNotes: '',
  imageRightsConfirmed: false,
  photoConsentConfirmed: false,
  noStockImagesConfirmed: false,
  payoutRecipientName: '',
  payoutOwnerType: '',
  payoutCountry: '',
  payoutCurrency: 'USD',
  payoutMethodIntent: '',
  payoutNotes: '',
  agreementsConfirmed: false,
  website: '',
}

export const stages = [
  'Who it is for',
  'The cause',
  'Proof',
  'Images',
  'Payout intent',
  'Review',
] as const

export type Errors = Partial<Record<keyof ApplicationDraft, string>>

export type StageProps = {
  draft: ApplicationDraft
  set: <K extends keyof ApplicationDraft>(
    key: K,
    value: ApplicationDraft[K],
  ) => void
  errors: Errors
}
