'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { campaignHref, type ManagedCampaign } from '@/lib/campaigns'
import { formatMoney } from '@/lib/money'

export function HomeImpact({ campaign }: { campaign: ManagedCampaign }) {
  const [selected, setSelected] = useState(campaign.impact[1]?.amount ?? campaign.impact[0].amount)
  const active = campaign.impact.find((item) => item.amount === selected) ?? campaign.impact[0]

  return (
    <section className="border-b border-rule/70">
      <div className="wrap py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal className="max-w-md">
            <p className="eyebrow">What a gift can do</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              A number is easier to give when it means something.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              For <span className="text-ink">{campaign.title.toLowerCase()}</span>, a
              gift turns into something concrete. Pick an amount and see the
              difference it makes.
            </p>
            <p className="mt-6 text-xs leading-relaxed text-muted">
              Example amounts for this appeal. The full budget is listed on the
              campaign page.
            </p>
          </Reveal>

          <div>
            <div className="grid gap-3 sm:grid-cols-2">
              {campaign.impact.map((item, index) => {
                const isActive = item.amount === active.amount
                return (
                  <Reveal key={item.amount} delay={index * 0.05}>
                    <button
                      type="button"
                      onClick={() => setSelected(item.amount)}
                      aria-pressed={isActive}
                      className={`w-full rounded-xl border p-5 text-left transition duration-200 ${
                        isActive
                          ? 'border-green/25 bg-green-soft/70'
                          : 'border-rule bg-white hover:border-green/20 hover:bg-sand'
                      }`}
                    >
                      <p className={`font-display text-2xl font-medium tabular-nums ${isActive ? 'text-green' : 'text-ink'}`}>
                        {formatMoney(item.amount, campaign.currency)}
                      </p>
                      <p className="mt-2 text-sm font-semibold leading-snug text-ink">
                        {item.label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.note}
                      </p>
                    </button>
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={0.12} className="mt-6 flex flex-wrap items-center gap-4 border-t border-rule/70 pt-5">
              <Link
                href={`${campaignHref(campaign.slug)}/donate?amount=${active.amount}`}
                className="btn btn-primary"
              >
                Give {formatMoney(active.amount, campaign.currency)}
              </Link>
              <p className="text-sm text-muted">
                for {campaign.title.toLowerCase()}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
