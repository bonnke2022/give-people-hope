import { SelectField, TextAreaField, TextField } from './fields'
import type { StageProps } from './types'

const categories = [
  { value: 'medical', label: 'Medical care' },
  { value: 'education', label: 'Education' },
  { value: 'clean_water', label: 'Clean water' },
  { value: 'emergency', label: 'Emergency relief' },
  { value: 'community', label: 'Community project' },
  { value: 'other', label: 'Something else' },
]

const currencies = [
  { value: 'USD', label: 'USD — US dollar' },
  { value: 'GBP', label: 'GBP — British pound' },
  { value: 'EUR', label: 'EUR — euro' },
  { value: 'NGN', label: 'NGN — Nigerian naira' },
]

export function StageCause({ draft, set, errors }: StageProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">The cause</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Say what is happening, what the money will pay for, and how much you need.
        </p>
      </div>

      <SelectField
        id="category"
        label="Category"
        value={draft.category}
        onChange={(value) => set('category', value)}
        options={categories}
        error={errors.category}
        required
      />

      <TextField
        id="causeTitle"
        label="Short title"
        value={draft.causeTitle}
        onChange={(value) => set('causeTitle', value)}
        placeholder="e.g. Clean water for Bwindi village"
        error={errors.causeTitle}
        required
      />

      <TextField
        id="causeLocation"
        label="Where the cause is based"
        value={draft.causeLocation}
        onChange={(value) => set('causeLocation', value)}
        placeholder="Town or area, country"
      />

      <TextAreaField
        id="causeSummary"
        label="In one paragraph, what is the need?"
        value={draft.causeSummary}
        onChange={(value) => set('causeSummary', value)}
        hint="This is what donors read first. At least 40 characters."
        error={errors.causeSummary}
        required
      />

      <TextAreaField
        id="fullStory"
        label="The full story"
        value={draft.fullStory}
        onChange={(value) => set('fullStory', value)}
        rows={6}
        hint="What happened, who it affects, and what changes if this succeeds."
      />

      <TextAreaField
        id="budgetBreakdown"
        label="What the money will pay for"
        value={draft.budgetBreakdown}
        onChange={(value) => set('budgetBreakdown', value)}
        hint="List the main items and rough costs. Quotes or invoices come at verification."
        error={errors.budgetBreakdown}
        required
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="targetAmount"
          label="Target amount"
          inputMode="numeric"
          value={draft.targetAmount}
          onChange={(value) => set('targetAmount', value.replace(/[^0-9.]/g, ''))}
          placeholder="5000"
          error={errors.targetAmount}
          required
        />
        <SelectField
          id="targetCurrency"
          label="Currency"
          value={draft.targetCurrency}
          onChange={(value) => set('targetCurrency', value)}
          options={currencies}
          error={errors.targetCurrency}
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="deadline"
          label="Fundraising deadline (optional)"
          type="date"
          value={draft.deadline}
          onChange={(value) => set('deadline', value)}
        />
        <TextField
          id="urgencyNotes"
          label="Why now? (optional)"
          value={draft.urgencyNotes}
          onChange={(value) => set('urgencyNotes', value)}
        />
      </div>
    </div>
  )
}
