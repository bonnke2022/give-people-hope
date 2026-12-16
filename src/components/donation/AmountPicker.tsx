'use client'

import { formatMoney } from '@/lib/money'
import type { Currency } from '@/lib/campaigns'

const presets: Record<Currency, number[]> = {
  NGN: [2000, 5000, 10000, 25000, 50000],
  USD: [25, 50, 100, 250, 500],
}

type Props = {
  currency: Currency
  amount: number | null
  onAmount: (value: number | null) => void
  error?: string
}

export function AmountPicker({ currency, amount, onAmount, error }: Props) {
  const options = presets[currency]
  const custom = amount !== null && !options.includes(amount)

  return (
    <fieldset>
      <legend className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
        Choose an amount
      </legend>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {options.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={amount === value}
            onClick={() => onAmount(value)}
            className="chip justify-center py-3 text-base font-semibold tabular-nums"
          >
            {formatMoney(value, currency)}
          </button>
        ))}
      </div>

      <div className="mt-3">
        <label htmlFor="custom-amount" className="sr-only">
          Another amount
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-muted">
            {currency === 'NGN' ? '₦' : '$'}
          </span>
          <input
            id="custom-amount"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            placeholder="Another amount"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'amount-error' : undefined}
            value={custom ? amount ?? '' : ''}
            onChange={(event) => {
              if (event.target.value === '') return onAmount(null)
              const next = Number(event.target.value)
              if (Number.isFinite(next)) onAmount(Math.round(next))
            }}
            className="field pl-8 tabular-nums"
          />
        </div>
      </div>

      {error ? (
        <p id="amount-error" className="mt-2 text-xs font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </fieldset>
  )
}
