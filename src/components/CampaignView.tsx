import Link from 'next/link'
import { CampaignMedia } from '@/components/campaign/CampaignMedia'
import { DonationCard } from './DonationCard'
import { ShareRow } from './ShareRow'
import { formatMoney, percentRaised } from '@/lib/money'
import { site } from '@/lib/site'
import type { ManagedCampaign } from '@/lib/campaigns'

export function CampaignView({ campaign }: { campaign: ManagedCampaign }) {
  const pct = percentRaised(campaign)
  const budgetTotal = campaign.breakdown.reduce((sum, item) => sum + item.amount, 0)
  const donateHref = `/c/${campaign.slug}/donate`

  return (
    <>
      {campaign.demo && (
        <div className="border-b border-rule bg-amber-soft/60">
          <div className="wrap flex flex-wrap items-center gap-2 py-2.5 text-sm text-ink">
            <span className="rounded-full bg-ink px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-paper">
              Sample
            </span>
            <p>
              This page is a design template. The cause and the numbers are
              illustrative, and no money is being collected.
            </p>
          </div>
        </div>
      )}

      <section className="wrap pb-10 pt-8 lg:pb-12 lg:pt-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-1.5 font-medium text-green-deep">
                <span className="h-2 w-2 rounded-full bg-green" aria-hidden="true" />
                Verified cause
              </span>
              <span className="text-rule" aria-hidden="true">
                /
              </span>
              <span className="text-muted">{campaign.location}</span>
            </div>

            <h1 className="mt-4 font-display text-[2.5rem] font-semibold leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              {campaign.title}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {campaign.summary}
            </p>

            <p className="mt-6 text-sm text-muted">
              Organised by{' '}
              <span className="font-semibold text-ink">
                {campaign.organiser.name}
              </span>{' '}
              · Verified {campaign.verifiedOn}
            </p>

            <div className="mt-6 flex items-center gap-3 lg:hidden">
              <span className="text-sm font-medium text-muted">
                {formatMoney(campaign.raised, campaign.currency)} raised ·{' '}
                {pct}%
              </span>
            </div>
          </div>

          <DonationCard campaign={campaign} />
        </div>
      </section>

      <div className="wrap">
        <figure>
          <div className="overflow-hidden rounded-2xl border border-rule">
            <CampaignMedia
              campaign={campaign}
              priority
              className="aspect-[4/3] w-full sm:aspect-[21/9]"
            />
          </div>
          <figcaption className="mt-2 text-xs text-muted">
            Illustration. In a live campaign this is the cause’s own photograph,
            checked before publishing.
          </figcaption>
        </figure>
      </div>

      <section aria-label="How donations work" className="mt-10 border-y border-rule bg-sand/50">
        <div className="wrap grid gap-6 py-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Checked by a person',
              body: 'Identity, bank account and budget are reviewed before publishing.',
            },
            {
              title: 'Money goes direct',
              body: 'Donations settle in the cause’s own account, never ours.',
            },
            {
              title: 'No cut of donations',
              body: 'The organiser pays us. Nothing is added to your gift.',
            },
            {
              title: 'A receipt every time',
              body: 'Emailed by the payment provider the moment your gift is made.',
            },
          ].map((item) => (
            <div key={item.title}>
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-green"
                >
                  <path
                    d="M3 8.5l3.2 3.2L13 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {item.title}
              </p>
              <p className="mt-1.5 pl-6 text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="wrap mt-12">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          <div className="min-w-0">
            <section aria-labelledby="story-heading">
              <h2 id="story-heading" className="eyebrow">
                The story
              </h2>
              <div className="prose-story mt-4">
                {campaign.story.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="budget-heading" className="mt-14">
              <h2 id="budget-heading" className="eyebrow">
                Where the money goes
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                The organiser publishes a line-by-line budget before the page
                goes live. Our fee is paid by the organiser and is never added
                to your donation.
              </p>

              <ul className="mt-6 space-y-5">
                {campaign.breakdown.map((item) => (
                  <li key={item.label}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-medium text-ink">{item.label}</p>
                      <p className="font-semibold tabular-nums text-ink">
                        {formatMoney(item.amount, campaign.currency)}
                      </p>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sand">
                      <div
                        className="h-full rounded-full bg-amber"
                        style={{
                          width: `${Math.max(
                            3,
                            Math.round((item.amount / Math.max(1, budgetTotal)) * 100)
                          )}%`,
                        }}
                      />
                    </div>
                    <p className="mt-1.5 text-sm text-muted">{item.note}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-baseline justify-between border-t border-rule pt-4">
                <p className="text-sm font-semibold text-ink">Total budget</p>
                <p className="font-display text-xl font-semibold tabular-nums text-ink">
                  {formatMoney(budgetTotal, campaign.currency)}
                </p>
              </div>
            </section>

            <section aria-labelledby="accountability-heading" className="mt-14">
              <h2 id="accountability-heading" className="eyebrow">
                Who is accountable
              </h2>
              <div className="mt-4 rounded-2xl border border-rule bg-white p-5">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-soft font-display text-lg font-semibold text-green-deep"
                    aria-hidden="true"
                  >
                    {campaign.organiser.name
                      .split(' ')
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-ink">
                      {campaign.organiser.name}
                    </p>
                    <p className="text-sm text-muted">{campaign.organiser.role}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {campaign.organiser.note}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-rule pt-4">
                  <span className="chip text-xs">
                    Identity checked
                  </span>
                  <span className="chip text-xs">
                    Bank account in the organisation’s name
                  </span>
                  <span className="chip text-xs">
                    Budget and quotes reviewed
                  </span>
                </div>
              </div>
            </section>

            <section aria-labelledby="updates-heading" className="mt-14">
              <h2 id="updates-heading" className="eyebrow">
                Updates
              </h2>
              {campaign.updates.length > 0 ? (
                <ol className="mt-5 space-y-6">
                  {campaign.updates.map((update) => (
                    <li
                      key={update.title}
                      className="border-l-2 border-green/25 pl-5"
                    >
                      <p className="text-xs font-medium uppercase tracking-[0.1em] text-muted">
                        {update.date}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold text-ink">
                        {update.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {update.body}
                      </p>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-sm text-muted">No updates yet.</p>
              )}
            </section>

            <section id="how" aria-labelledby="how-heading" className="mt-16">
              <h2 id="how-heading" className="font-display text-3xl font-semibold text-ink">
                How a page gets published
              </h2>
              <ol className="mt-6 grid gap-5 sm:grid-cols-3">
                {[
                  {
                    step: '1',
                    title: 'Apply',
                    body: 'Tell us who you are, who the money is for, and what it buys. No account needed to start.',
                  },
                  {
                    step: '2',
                    title: 'Get verified',
                    body: 'We check identity, a bank account in the organisation’s name, and the budget against quotes.',
                  },
                  {
                    step: '3',
                    title: 'Go live',
                    body: 'We build the page with you. Donations settle in your account and you post updates.',
                  },
                ].map((item) => (
                  <li key={item.step} className="rounded-2xl border border-rule bg-white p-5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-soft font-display text-sm font-semibold text-green-deep">
                      {item.step}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ol>
              <Link href="/apply" className="btn btn-primary mt-6">
                Start a fundraiser
              </Link>
            </section>

            <section aria-labelledby="faq-heading" className="mt-16">
              <h2 id="faq-heading" className="font-display text-3xl font-semibold text-ink">
                Questions people ask
              </h2>
              <div className="mt-4 divide-y divide-rule border-y border-rule">
                {[
                  {
                    q: 'How do I know this campaign is real?',
                    a: 'Every campaign is checked before it is published: identity, a bank account in the organisation’s name, and a budget backed by quotes. Organisers are expected to post updates when things change.',
                  },
                  {
                    q: 'Where does my money actually go?',
                    a: 'To the cause’s payment provider, then into the cause’s own bank account. We never hold, route or pay out donations.',
                  },
                  {
                    q: 'Do you take a percentage?',
                    a: 'No. The organiser pays a setup fee and a monthly hosting fee. Nothing is deducted from your donation by us.',
                  },
                  {
                    q: 'What if the goal is not reached?',
                    a: 'Donations are not held until the goal is met — they reach the cause as they are made. If the plan changes, the organiser is expected to explain it in a public update.',
                  },
                  {
                    q: 'Can I give from outside the country?',
                    a: 'Yes, where the cause’s payment provider accepts international cards and wallets. The checkout shows the supported methods before you pay.',
                  },
                  {
                    q: 'Will I get a receipt?',
                    a: 'Yes — by email from the payment provider immediately after payment. Whether a gift is tax-deductible depends on the cause’s own registration.',
                  },
                ].map((item) => (
                  <details key={item.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <span
                        aria-hidden="true"
                        className="text-xl leading-none text-green transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-5">
              <p className="eyebrow">Organiser</p>
              <p className="mt-2 font-semibold text-ink">{campaign.organiser.name}</p>
              <p className="mt-1 text-sm text-muted">{campaign.organiser.role}</p>
              <p className="mt-3 border-t border-rule pt-3 text-sm leading-relaxed text-muted">
                {campaign.organiser.note}
              </p>
              <Link
                href="/safety"
                className="mt-3 inline-block text-sm font-semibold text-green hover:underline"
              >
                How we verify causes →
              </Link>
            </div>

            <div className="card p-5">
              <p className="eyebrow">Share</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A share is worth more than a like. Send this to one person who
                would care.
              </p>
              <div className="mt-3">
                <ShareRow title={campaign.title} />
              </div>
            </div>

            <div className="rounded-2xl border border-rule p-5">
              <p className="text-sm font-semibold text-ink">Something wrong?</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Report a campaign and a person will look at it.
              </p>
              <a
                href={`mailto:${site.safetyEmail}?subject=${encodeURIComponent(
                  `Concern: ${campaign.title}`
                )}`}
                className="mt-2 inline-block text-sm font-semibold text-green hover:underline"
              >
                Report this campaign →
              </a>
            </div>
          </aside>
        </div>
      </div>

      <section className="mt-16 bg-green-deep">
        <div className="wrap flex flex-col items-start gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold text-paper sm:text-4xl">
              Help this cause get there.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/70">
              {formatMoney(campaign.raised, campaign.currency)} raised so far
              from {campaign.donors} people. {campaign.daysLeft} days left.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href={donateHref} className="btn btn-amber">
              Donate
            </Link>
            <Link
              href="/browse"
              className="btn border border-paper/25 bg-transparent text-paper hover:border-paper/60"
            >
              Browse causes
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
