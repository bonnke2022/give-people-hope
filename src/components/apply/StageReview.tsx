import { CheckField } from './fields'
import { stages } from './types'
import type { ApplicationDraft, Errors } from './types'

type Props = {
  draft: ApplicationDraft
  set: <K extends keyof ApplicationDraft>(key: K, value: ApplicationDraft[K]) => void
  errors: Errors
  onEdit: (stage: number) => void
}

function summary(draft: ApplicationDraft, stage: number): string[] {
  if (stage === 0) {
    return [
      `Applying as: ${draft.organiserType || '—'}`,
      `${draft.fullName || '—'} · ${draft.email || '—'}`,
      `${draft.city || 'City not given'}, ${draft.country || '—'}`,
      draft.relationship ? `Relationship: ${draft.relationship}` : '',
      draft.beneficiaryConsent ? 'Beneficiary permission: confirmed' : 'Beneficiary permission: missing',
    ].filter(Boolean)
  }
  if (stage === 1) {
    return [
      `${draft.category || '—'} · ${draft.causeTitle || '—'}`,
      draft.causeLocation || 'Location not given',
      draft.causeSummary || '—',
      `Target: ${draft.targetAmount || '—'} ${draft.targetCurrency}`,
      draft.deadline ? `Deadline: ${draft.deadline}` : '',
      draft.budgetBreakdown || '—',
    ].filter(Boolean)
  }
  if (stage === 2) {
    return [
      draft.proofSummary || '—',
      draft.proofLinks.trim() ? `Links:\n${draft.proofLinks.trim()}` : '',
    ].filter(Boolean)
  }
  if (stage === 3) {
    return [
      draft.imageNotes || '—',
      `Rights: ${draft.imageRightsConfirmed ? 'confirmed' : 'missing'} · Photo consent: ${draft.photoConsentConfirmed ? 'confirmed' : 'missing'} · No stock as real: ${draft.noStockImagesConfirmed ? 'confirmed' : 'missing'}`,
    ]
  }
  if (stage === 4) {
    return [
      `Recipient: ${draft.payoutRecipientName || '—'} (${draft.payoutOwnerType || '—'})`,
      `${draft.payoutCountry || '—'} · ${draft.payoutCurrency}`,
      draft.payoutMethodIntent || '—',
      draft.payoutNotes || '',
    ].filter(Boolean)
  }
  return []
}

export function StageReview({ draft, set, errors, onEdit }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">Review and submit</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          This is what the review team will see. Check it carefully — you can still go back
          and change anything.
        </p>
      </div>

      <div className="space-y-3">
        {stages.slice(0, 5).map((label, stage) => (
          <section key={label} className="rounded-xl border border-rule bg-sand/40 p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-ink">{label}</h3>
              <button
                type="button"
                onClick={() => onEdit(stage)}
                className="text-sm font-semibold text-green hover:underline"
              >
                Edit
              </button>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
              {summary(draft, stage).map((line, index) => (
                <li key={index} className="whitespace-pre-line">{line}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="space-y-4 rounded-xl border border-rule bg-sand/50 p-4">
        <CheckField
          id="agreementsConfirmed"
          checked={draft.agreementsConfirmed}
          onChange={(value) => set('agreementsConfirmed', value)}
          error={errors.agreementsConfirmed}
        >
          Everything above is accurate. I have the right to share this story and these
          images, and I understand GivePeopleHope checks each cause by hand before
          publishing. No bank details or ID numbers have been entered here.
        </CheckField>
      </div>

      <p className="text-xs leading-relaxed text-muted">
        Submitting sends this to review. It does not publish a fundraiser and does not
        start any payment collection.
      </p>
    </div>
  )
}
