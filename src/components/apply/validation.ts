import type { ApplicationDraft, Errors } from './types'

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** One source of truth for both the browser steps and the API. */
export function validateStage(
  draft: ApplicationDraft,
  stage: number,
): Errors {
  const errors: Errors = {}

  if (stage === 0) {
    if (!draft.organiserType) errors.organiserType = 'Choose who is applying.'
    if (draft.fullName.trim().length < 2) errors.fullName = 'Enter your full name.'
    if (!emailPattern.test(draft.email.trim())) errors.email = 'Enter a valid email address.'
    if (draft.country.trim().length < 2) errors.country = 'Enter your country.'
    if (
      draft.organiserType === 'someone_else' &&
      draft.relationship.trim().length < 2
    ) {
      errors.relationship = 'Tell us how you know them.'
    }
    if (!draft.beneficiaryConsent) {
      errors.beneficiaryConsent = 'We need this permission before we can share a story.'
    }
  }

  if (stage === 1) {
    if (!draft.category) errors.category = 'Choose a category.'
    if (draft.causeTitle.trim().length < 4) errors.causeTitle = 'Enter a short title.'
    if (draft.causeSummary.trim().length < 40) {
      errors.causeSummary = 'Please add at least 40 characters.'
    }
    if (draft.budgetBreakdown.trim().length < 10) {
      errors.budgetBreakdown = 'Say what the money will pay for.'
    }
    const amount = Number(draft.targetAmount)
    if (!Number.isFinite(amount) || amount < 1) {
      errors.targetAmount = 'Enter a target amount of at least 1.'
    }
    if (!draft.targetCurrency) errors.targetCurrency = 'Choose a currency.'
  }

  if (stage === 2 && draft.proofSummary.trim().length < 20) {
    errors.proofSummary = 'Tell us how we can check this is real.'
  }

  if (stage === 3) {
    if (draft.imageNotes.trim().length < 10) {
      errors.imageNotes = 'Describe the images you can provide.'
    }
    if (!draft.imageRightsConfirmed) errors.imageRightsConfirmed = 'Please confirm.'
    if (!draft.photoConsentConfirmed) errors.photoConsentConfirmed = 'Please confirm.'
    if (!draft.noStockImagesConfirmed) errors.noStockImagesConfirmed = 'Please confirm.'
  }

  if (stage === 4) {
    if (draft.payoutRecipientName.trim().length < 2) {
      errors.payoutRecipientName = 'Enter who should receive funds.'
    }
    if (!draft.payoutOwnerType) errors.payoutOwnerType = 'Choose who this is.'
    if (draft.payoutCountry.trim().length < 2) {
      errors.payoutCountry = 'Enter the payout country.'
    }
    if (!/^[A-Z]{3}$/.test(draft.payoutCurrency.trim())) {
      errors.payoutCurrency = 'Use a three-letter code, e.g. USD.'
    }
    if (!draft.payoutMethodIntent) errors.payoutMethodIntent = 'Choose a method.'
  }

  if (stage === 5 && !draft.agreementsConfirmed) {
    errors.agreementsConfirmed = 'Please confirm before submitting.'
  }

  return errors
}

export function validateAll(draft: ApplicationDraft): { stage: number; errors: Errors } | null {
  for (let stage = 0; stage < 6; stage++) {
    const errors = validateStage(draft, stage)
    if (Object.keys(errors).length > 0) return { stage, errors }
  }
  return null
}
