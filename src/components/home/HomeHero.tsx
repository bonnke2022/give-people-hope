import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'
import { ApplyCta } from '@/components/ApplyCta'
import { campaignHref, type Campaign } from '@/lib/campaigns'
import { formatMoney, percentRaised } from '@/lib/money'
import { Progress } from '@/components/Progress'

type Props = { campaign: Campaign }

export function HomeHero({ campaign }: Props) {
  const managed = campaign.kind === 'managed' ? campaign : null
  const pct = managed ? percentRaised(managed) : null

  return (
    <section className="border-b border-rule bg-paper">
      <div className="wrap py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow">A fundraising platform built on proof</p>
            <h1 className="mt-6 font-display text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0e5a3a] sm:text-6xl lg:text-[4.5rem]">
              Know who you are helping.
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-[1.7] text-muted sm:text-[1.25rem]">
              Every cause on GivePeopleHope is checked by a person before it goes live.
              Donations are collected here, tracked to the appeal, and never reduced by a platform cut.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href={campaignHref(campaign.slug)} className="btn btn-primary">
                Give to a verified cause
              </Link>
              <ApplyCta className="btn btn-ghost" source="home-hero" />
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <Reveal delay={0.06}>
            <div className="rounded-xl border border-rule bg-white/80 p-7 shadow-[0_1px_2px_rgba(24,33,28,0.04)] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">Featured appeal</p>
                  <p className="mt-4 text-sm text-muted">{campaign.location}</p>
                </div>
                <span className="rounded-xl bg-green-soft px-3 py-1 text-xs font-semibold text-[#0e5a3a]">Verified</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[2rem]">
                {campaign.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{campaign.summary}</p>

              {managed && pct !== null ? (
                <div className="mt-8">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted">Raised so far</p>
                      <p className="mt-1 font-display text-4xl font-semibold tracking-[-0.02em] text-ink">
                        {formatMoney(managed.raised, managed.currency)}
                      </p>
                    </div>
                    <p className="pb-1 text-sm text-muted">of {formatMoney(managed.goal, managed.currency)} goal</p>
                  </div>
                  <div className="mt-4">
                    <Progress value={pct} label={`${pct}% of goal raised`} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                    <span><span className="font-semibold text-ink">{pct}%</span> funded</span>
                    <span><span className="font-semibold text-ink">{managed.donors}</span> donors</span>
                    <span><span className="font-semibold text-ink">{managed.daysLeft}</span> days left</span>
                  </div>
                </div>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={`${campaignHref(campaign.slug)}/donate`} className="btn btn-primary">Give now</Link>
                <Link href={campaignHref(campaign.slug)} className="btn btn-ghost">Read the story</Link>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted">Demo figures shown for illustration. No real money is collected on this build.</p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-xl border border-rule bg-sand/60 p-7 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">Why people can trust it</p>
              <dl className="mt-6 space-y-6">
                <div>
                  <dt className="text-base font-semibold text-ink">Checked by a person</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">Every appeal is reviewed before it goes live. No anonymous, unverified pages.</dd>
                </div>
                <div className="border-t border-rule pt-6">
                  <dt className="text-base font-semibold text-ink">Nothing taken from the gift</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">We never skim a percentage off a donation. The amount given is the amount recorded.</dd>
                </div>
                <div className="border-t border-rule pt-6">
                  <dt className="text-base font-semibold text-ink">Collected here, with a receipt</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">Donations are made on this platform and tracked to the appeal, in one place.</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
