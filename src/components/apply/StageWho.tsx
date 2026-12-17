import { CheckField, SelectField, TextField } from './fields'
import type { StageProps } from './types'

export function StageWho({ draft, set, errors }: StageProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">Who is this for?</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          A named person must always be accountable, even when the cause is an organisation.
        </p>
      </div>

      <SelectField
        id="organiserType"
        label="I am applying as"
        value={draft.organiserType}
        onChange={(value) => set('organiserType', value)}
        options={[
          { value: 'individual', label: 'An individual (my own cause)' },
          { value: 'someone_else', label: 'Someone else (a friend or family member)' },
          { value: 'organisation', label: 'An organisation or community group' },
        ]}
        error={errors.organiserType}
        required
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="fullName"
          label="Your full name"
          value={draft.fullName}
          onChange={(value) => set('fullName', value)}
          autoComplete="name"
          error={errors.fullName}
          required
        />
        <TextField
          id="email"
          label="Email address"
          type="email"
          value={draft.email}
          onChange={(value) => set('email', value)}
          hint="We will use the email on your account unless you change it here."
          error={errors.email}
          required
        />
      </div>

      {draft.organiserType === 'someone_else' ? (
        <TextField
          id="relationship"
          label="Your relationship to the person this helps"
          value={draft.relationship}
          onChange={(value) => set('relationship', value)}
          placeholder="e.g. sister, neighbour, colleague"
          error={errors.relationship}
          required
        />
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="city"
          label="City"
          value={draft.city}
          onChange={(value) => set('city', value)}
        />
        <TextField
          id="country"
          label="Country"
          value={draft.country}
          onChange={(value) => set('country', value)}
          error={errors.country}
          required
        />
      </div>

      <TextField
        id="phone"
        label="Phone number (optional)"
        type="tel"
        inputMode="tel"
        value={draft.phone}
        onChange={(value) => set('phone', value)}
        hint="Only used by the review team if they need to reach you quickly."
      />

      <CheckField
        id="beneficiaryConsent"
        checked={draft.beneficiaryConsent}
        onChange={(value) => set('beneficiaryConsent', value)}
        error={errors.beneficiaryConsent}
      >
        I confirm I have permission from the person this fundraiser is for (or their
        legal guardian) to share their story.
      </CheckField>
    </div>
  )
}
