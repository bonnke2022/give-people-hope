'use client'

import type { Currency } from '@/lib/campaigns'
import { formatMoney } from '@/lib/money'

export type Details = {
  name: string
  email: string
  message: string
  anonymous: boolean
  support: boolean
}

type Props = {
  details: Details
  onChange: (patch: Partial<Details>) => void
  currency: Currency
  supportAmount: number
  errors: Partial<Record<'name' | 'email', string>>
}

export function DonorDetails({
  details,
  onChange,
  currency,
  supportAmount,
  errors,
}: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="donor-name" className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
          Your name
        </label>
        <input
          id="donor-name"
          type="text"
          autoComplete="name"
          value={details.name}
          onChange={(event) => onChange({ name: event.target.value })}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          placeholder="Adaeze Okonkwo"
          className="field mt-2"
        />
        {errors.name ? (
          <p id="name-error" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="donor-email" className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
          Email for your receipt
        </label>
        <input
          id="donor-email"
          type="email"
          autoComplete="email"
          value={details.email}
          onChange={(event) => onChange({ email: event.target.value })}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          placeholder="you@example.com"
          className="field mt-2"
        />
        {errors.email ? (
          <p id="email-error" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="donor-message" className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
          Message <span className="normal-case tracking-normal">(optional, shown on the page)</span>
        </label>
        <textarea
          id="donor-message"
          rows={3}
          maxLength={280}
          value={details.message}
          onChange={(event) => onChange({ message: event.target.value })}
          placeholder="Keep going."
          className="field mt-2 resize-none"
        />
        <p className="mt-1 text-right text-[0.6875rem] text-muted">
          {details.message.length}/280
        </p>
      </div>

      <div className="space-y-2 rounded-xl border border-rule bg-paper/60 px-4 py-3">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink">
          <input
            type="checkbox"
            checked={details.anonymous}
            onChange={(event) => onChange({ anonymous: event.target.checked })}
            className="mt-0.5 h-4 w-4 accent-[var(--color-green)]"
          />
          <span>
            Give anonymously
            <span className="mt-0.5 block text-xs leading-relaxed text-muted">
              Your name and message stay off the public page. We still email your
              receipt.
            </span>
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-3 border-t border-rule pt-3 text-sm text-ink">
          <input
            type="checkbox"
            checked={details.support}
            onChange={(event) => onChange({ support: event.target.checked })}
            className="mt-0.5 h-4 w-4 accent-[var(--color-green)]"
          />
          <span>
            Add {formatMoney(supportAmount, currency)} to keep pages free for causes
            <span className="mt-0.5 block text-xs leading-relaxed text-muted">
              Optional. It is added to your payment, never taken out of the cause’s
              donation.
            </span>
          </span>
        </label>
      </div>
    </div>
  )
}
