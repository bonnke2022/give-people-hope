import { TextAreaField } from './fields'
import type { StageProps } from './types'

export function StageProof({ draft, set, errors }: StageProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">Proof</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          We check causes by hand. Anything that helps a stranger confirm this is real
          belongs here. Documents are requested later, after we contact you.
        </p>
      </div>

      <TextAreaField
        id="proofSummary"
        label="How can we verify this cause?"
        value={draft.proofSummary}
        onChange={(value) => set('proofSummary', value)}
        rows={5}
        hint="Name the hospital, school, group or person involved, and who can confirm the need."
        error={errors.proofSummary}
        required
      />

      <TextAreaField
        id="proofLinks"
        label="Public links (one per line, optional)"
        value={draft.proofLinks}
        onChange={(value) => set('proofLinks', value)}
        rows={3}
        hint="A news report, official page, or social account that supports the story."
      />

      <div className="rounded-xl border border-rule bg-sand/50 p-4 text-sm leading-relaxed text-muted">
        <p className="font-medium text-ink">At verification we will ask for</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Government ID for the accountable person.</li>
          <li>Registration documents if this is an organisation.</li>
          <li>Quotes or invoices for the main budget items.</li>
        </ul>
        <p className="mt-3 text-xs">
          Do not paste ID numbers, bank accounts or card details into this form.
        </p>
      </div>
    </div>
  )
}
