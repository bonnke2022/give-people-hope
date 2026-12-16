'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Currency } from '@/lib/campaigns'
import { formatMoney } from '@/lib/money'
import { AmountPicker } from './AmountPicker'
import { DonorDetails, type Details } from './DonorDetails'

type Props = {
  slug: string
  currency: Currency
  causeName: string
  defaultAmount: number | null
}

const emptyDetails: Details = {
  name: '',
  email: '',
  message: '',
  anonymous: false,
  support: false,
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

export function DonationForm({ slug, currency, causeName, defaultAmount }: Props) {
  const [amount, setAmount] = useState<number | null>(defaultAmount)
  const [details, setDetails] = useState<Details>(emptyDetails)
  const [attempted, setAttempted] = useState(false)
  const [sent, setSent] = useState(false)

  const minimum = currency === 'NGN' ? 100 : 2
  const supportAmount = currency === 'NGN' ? 500 : 2

  const errors: { amount?: string; name?: string; email?: string } = {}
  if (amount === null || amount < minimum) {
    errors.amount = `Enter an amount of at least ${formatMoney(minimum, currency)}.`
  }
  if (details.name.trim().length < 2) {
    errors.name = 'Tell us who the receipt is for.'
  }
  if (!isValidEmail(details.email)) {
    errors.email = 'We need a working email to send your receipt.'
  }

  const gift = amount ?? 0
  const support = details.support ? supportAmount : 0
  const total = gift + support
  const ready = Object.keys(errors).length === 0

  function patch(next: Partial<Details>) {
    setDetails((current) => ({ ...current, ...next }))
  }

  function submit() {
    setAttempted(true)
    if (!ready) return
    setSent(true)
  }

  if (sent) {
    return (
      <div className="px-5 py-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-soft text-xl">
          ✓
        </div>
        <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
          Thank you, {details.name.trim().split(' ')[0]}.
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
          This form is complete and checked. Payment is not connected on this
          build, so nothing has been charged.
        </p>

        <dl className="mx-auto mt-6 max-w-xs space-y-2 rounded-xl border border-rule bg-paper/60 px-4 py-4 text-left text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Gift to {causeName}</dt>
            <dd className="font-semibold tabular-nums text-ink">
              {formatMoney(gift, currency)}
            </dd>
          </div>
          {support > 0 ? (
            <div className="flex justify-between">
              <dt className="text-muted">Platform support</dt>
              <dd className="font-semibold tabular-nums text-ink">
                {formatMoney(support, currency)}
              </dd>
            </div>
          ) : null}
          <div className="flex justify-between border-t border-rule pt-2">
            <dt className="font-semibold text-ink">Total</dt>
            <dd className="font-semibold tabular-nums text-ink">
              {formatMoney(total, currency)}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => {
            setSent(false)
            setAttempted(false)
          }}
          className="btn btn-ghost mt-6"
        >
          Back to the form
        </button>

        <div className="mt-4">
          <Link
            href={`/c/${slug}`}
            className="text-xs font-semibold text-green hover:underline"
          >
            Return to the campaign →
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="px-5 py-6">
      <div className="space-y-6">
        <AmountPicker
          currency={currency}
          amount={amount}
          onAmount={setAmount}
          error={attempted ? errors.amount : undefined}
        />

        <div className="border-t border-rule pt-6">
          <DonorDetails
            details={details}
            onChange={patch}
            currency={currency}
            supportAmount={supportAmount}
            errors={attempted ? { name: errors.name, email: errors.email } : {}}
          />
        </div>

        <div className="rounded-2xl bg-green-soft px-4 py-4">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-green-deep/75">Your gift</span>
            <span className="font-semibold tabular-nums text-green-deep">
              {formatMoney(gift, currency)}
            </span>
          </div>
          {support > 0 ? (
            <div className="mt-1.5 flex items-baseline justify-between text-sm">
              <span className="text-green-deep/75">Platform support</span>
              <span className="font-semibold tabular-nums text-green-deep">
                {formatMoney(support, currency)}
              </span>
            </div>
          ) : null}
          <div className="mt-2.5 flex items-baseline justify-between border-t border-green/15 pt-2.5">
            <span className="text-sm font-semibold text-green-deep">
              Paying today
            </span>
            <span className="font-display text-2xl font-semibold tabular-nums text-green-deep">
              {formatMoney(total, currency)}
            </span>
          </div>
        </div>

        <button type="button" onClick={submit} className="btn btn-primary w-full text-base">
          Donate {formatMoney(total, currency)}
        </button>

        <p className="rounded-lg bg-amber-soft/70 px-3 py-2 text-center text-xs font-medium leading-relaxed text-ink">
          Demo build — no payment is taken. Card and bank transfer connect here in
          production.
        </p>

        <ul className="space-y-2 border-t border-rule pt-4 text-xs leading-relaxed text-muted">
          <li>Your payment details are handled securely at checkout.</li>
          <li>Nothing is deducted from your gift. No percentage, no fee.</li>
          <li>Your receipt is emailed by GivePeopleHope.</li>
        </ul>
      </div>
    </div>
  )
}
