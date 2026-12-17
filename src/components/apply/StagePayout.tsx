import { SelectField, TextAreaField, TextField } from './fields'
import type { StageProps } from './types'

const owners = [
  { value: 'individual', label: 'The person this fundraiser helps' },
  { value: 'organiser', label: 'Me, the organiser' },
  { value: 'organisation', label: 'A registered organisation' },
]

const methods = [
  { value: 'bank_transfer', label: 'Bank transfer' },
  { value: 'mobile_money', label: 'Mobile money' },
  { value: 'other', label: 'Other (explain below)' },
]

export function StagePayout({ draft, set, errors }: StageProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">Payout intent</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Tell us who should receive funds and where. Bank details and ID checks happen
          later in the payment provider&apos;s secure process — never in this form.
        </p>
      </div>

      <TextField
        id="payoutRecipientName"
        label="Who should receive the funds?"
        value={draft.payoutRecipientName}
        onChange={(value) => set('payoutRecipientName', value)}
        placeholder="Full name or registered organisation name"
        error={errors.payoutRecipientName}
        required
      />

      <SelectField
        id="payoutOwnerType"
        label="Who is that?"
        value={draft.payoutOwnerType}
        onChange={(value) => set('payoutOwnerType', value)}
        options={owners}
        error={errors.payoutOwnerType}
        required
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="payoutCountry"
          label="Payout country"
          value={draft.payoutCountry}
          onChange={(value) => set('payoutCountry', value)}
          error={errors.payoutCountry}
          required
        />
        <TextField
          id="payoutCurrency"
          label="Preferred currency"
          value={draft.payoutCurrency}
          onChange={(value) => set('payoutCurrency', value.toUpperCase().slice(0, 3))}
          hint="Three-letter code, e.g. USD, GBP, NGN."
          error={errors.payoutCurrency}
        />
      </div>

      <SelectField
        id="payoutMethodIntent"
        label="Preferred payout method"
        value={draft.payoutMethodIntent}
        onChange={(value) => set('payoutMethodIntent', value)}
        options={methods}
      />

      <TextAreaField
        id="payoutNotes"
        label="Anything else we should know? (optional)"
        value={draft.payoutNotes}
        onChange={(value) => set('payoutNotes', value)}
        rows={3}
        hint="For example, restrictions in the payout country or why another person receives funds."
      />

      <div className="rounded-xl border border-rule bg-sand/50 p-4 text-xs leading-relaxed text-muted">
        This build has no donation rail yet. Payout support depends on the payment
        provider&apos;s supported countries, currencies and checks. There is no Nigeria
        donation rail and no crypto option in this build.
      </div>
    </div>
  )
}
