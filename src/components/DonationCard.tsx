'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Progress } from './Progress'
import type { ManagedCampaign } from '@/lib/campaigns'
import { formatMoney, percentRaised } from '@/lib/money'

const PRESETS: Record<ManagedCampaign['currency'], number[]> = {
  USD: [10, 25, 50, 100, 250],
  NGN: [2000, 5000, 10000, 25000, 50000],
}

export function DonationCard({ campaign }: { campaign: ManagedCampaign }) {
  const presets = PRESETS[campaign.currency]
  const [selected, setSelected] = useState(presets[2])
  const [custom, setCustom] = useState('')

  const pct = percentRaised(campaign)
  const parsed = custom.trim() === '' ? selected : Number(custom)
  const valid = Number.isFinite(parsed) && parsed >= 1
  const amount = valid ? Math.round(parsed) : 0
  const donateHref = `/c/${campaign.slug}/donate?amount=${amount}`

  return (
    <div id="donate" className="card scroll-mt-24 p-5 sm:p-6">
      <p className="eyebrow">Raised so far</p>
      <div className="mt-1 flex items-end justify-between gap-3">
        <p className="font-display text-4xl font-semibold leading-none tracking-tight text-ink">
          {formatMoney(campaign.raised, campaign.currency)}
        </p>
        <span className="rounded-full bg-green-soft px-2.5 py-1 text-xs font-semibold text-green-deep">
          {pct}% funded
        </span>
      </div>
      <p className="mt-2 text-sm text-muted">
        of {formatMoney(campaign.goal, campaign.currency)} goal
      </p>

      <div className="mt-4">
        <Progress
          value={pct}
          label={`${pct}% of ${formatMoney(campaign.goal, campaign.currency)} raised`}
          tone="amber"
        />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-xs text-muted">Donors</dt>
          <dd className="mt-0.5 font-semibold text-ink">{campaign.donors}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Time left</dt>
          <dd className="mt-0.5 font-semibold text-ink">{campaign.daysLeft} days</dd>
        </div>
      </dl>

      <hr className="rule my-5" />

      <fieldset>
        <legend className="text-sm font-semibold text-ink">Choose an amount</legend>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {presets.map((preset) => {
            const active = custom.trim() === '' && selected === preset
            return (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setSelected(preset)
                  setCustom('')
                }}
                aria-pressed={active}
                className={`rounded-xl border px-2 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'border-green bg-green-soft text-green-deep'
                    : 'border-rule bg-white text-ink hover:border-green/50'
                }`}
              >
                {formatMoney(preset, campaign.currency)}
              </button>
            )
          })}
        </div>

        <label
          htmlFor="custom-amount"
          className="mt-4 block text-xs font-medium text-muted"
        >
          Or enter your own amount
        </label>
        <div className="relative mt-1.5">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted">
            {campaign.currency === 'NGN' ? '₦' : '$'}
          </span>
          <input
            id="custom-amount"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            placeholder="Other amount"
            className="field pl-7"
          />
        </div>
      </fieldset>

      {valid ? (
        <Link
          href={donateHref}
          className="btn btn-primary mt-4 w-full text-base"
        >
          Donate {formatMoney(amount, campaign.currency)}
        </Link>
      ) : (
        <button type="button" disabled className="btn btn-primary mt-4 w-full text-base">
          Enter an amount
        </button>
      )}

      <p className="mt-3 text-center text-xs leading-relaxed text-muted">
        Secure checkout on GivePeopleHope. Card and bank transfer options will show at payment.
      </p>

      {campaign.demo ? (
        <p className="mt-3 rounded-lg bg-sand px-3 py-2 text-center text-xs font-medium text-ink">
          Demo page — checkout is not connected.
        </p>
      ) : (
        <p className="mt-3 text-center text-xs leading-relaxed text-muted">
          We do not take a percentage from your donation.
        </p>
      )}
    </div>
  )
}
