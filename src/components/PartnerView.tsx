import Link from 'next/link'
import { CampaignMedia, CreditLine } from '@/components/campaign/CampaignMedia'
import { ShareRow } from './ShareRow'
import { site } from '@/lib/site'
import type { PartnerCampaign } from '@/lib/campaigns'

const faq = [
  {
    q: 'Is this PCRF’s official page?',
    a: 'No. GivePeopleHope is independent and not affiliated with PCRF. We build and host the appeal here and we do not speak for them.',
  },
  {
    q: 'Where does my money actually go?',
    a: 'To the Gaza work described on this page. Donations are collected here, recorded against this appeal, and released to PCRF. No third-party checkout is involved.',
  },
  {
    q: 'Do you take a cut?',
    a: 'No. This is a partner showcase and we take nothing from donations. Our revenue comes from organiser fees for the pages we build.',
  },
  {
    q: 'Is my donation tax-deductible?',
    a: 'Whether a gift is deductible depends on your country and your tax position. GivePeopleHope issues the receipt for payments made here, and PCRF can confirm its own status.',
  },
  {
    q: 'Why is GivePeopleHope featuring Gaza?',
    a: 'Because it is a real, vetted appeal with a public audit trail, and it shows the standard we build to. We will feature causes from many countries.',
  },
  {
    q: 'How do you choose causes?',
    a: 'Registered or independently verifiable organisations with public accounts, a clear budget, and a direct way to donate. We never take a percentage.',
  },
]

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green">
      <path
        d="M3 8.5l3.2 3.2L13 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PartnerDonateCard({ campaign }: { campaign: PartnerCampaign }) {
  const p = campaign.partner

  return (
    <div id="donate" className="card scroll-mt-24 p-5 sm:p-6">
      <p className="eyebrow">Give directly</p>
      <p className="mt-2 font-display text-2xl font-semibold leading-snug text-ink">
        Support {p.name}’s Gaza appeal
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Donations are collected here, on GivePeopleHope. Nothing is passed to a
        third-party checkout.
      </p>

      <Link href={`/c/${campaign.slug}/donate`} className="btn btn-amber mt-5 w-full text-base">
        Donate to this appeal
      </Link>

      <p className="mt-3 text-center text-xs leading-relaxed text-muted">
        Card and bank transfer. Payments are not connected yet on this build.
      </p>

      <div className="mt-4 space-y-2 border-t border-rule pt-4 text-xs leading-relaxed text-muted">
        <p className="flex gap-2">
          <Check />
          Collected in-house. Money never leaves this platform.
        </p>
        <p className="flex gap-2">
          <Check />
          Receipt emailed by GivePeopleHope.
        </p>
        <p className="flex gap-2">
          <Check />
          We take no fee from donations.
        </p>
      </div>

      <p className="mt-4 rounded-lg bg-sand px-3 py-2 text-center text-xs font-medium leading-relaxed text-ink">
        {p.disclaimer}
      </p>
    </div>
  )
}

export function PartnerView({ campaign }: { campaign: PartnerCampaign }) {
  const p = campaign.partner

  return (
    <>
      <div className="border-b border-rule bg-green-deep">
        <div className="wrap flex flex-wrap items-center gap-2 py-2.5 text-sm text-paper">
          <span className="rounded-full bg-amber px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-ink">
            Partner
          </span>
          <p className="text-paper/85">
            This is a partner appeal. Donations are collected in-house on
            GivePeopleHope.
          </p>
        </div>
      </div>

      <section className="wrap pb-10 pt-8 lg:pb-12 lg:pt-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-1.5 font-medium text-green-deep">
                <span className="h-2 w-2 rounded-full bg-green" aria-hidden="true" />
                Vetted partner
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
              Run by{' '}
              <span className="font-semibold text-ink">{p.name}</span> ·{' '}
              {p.legalStatus}
            </p>
          </div>

          <PartnerDonateCard campaign={campaign} />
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
            {campaign.photo ? (
              <CreditLine campaign={campaign} />
            ) : (
              <>
                Illustration, not a photograph from Gaza. Approved imagery from{' '}
                {p.name} will replace it.
              </>
            )}
          </figcaption>
        </figure>
      </div>

      <section aria-label="How this page works" className="mt-10 border-y border-rule bg-sand/50">
        <div className="wrap grid gap-6 py-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Vetted cause',
              body: 'Registered, checked, and accountable in public.',
            },
            {
              title: 'Collected here',
              body: 'Your gift is paid on this page, in one place.',
            },
            {
              title: 'One visible total',
              body: 'Every gift counts against this appeal’s balance.',
            },
            {
              title: 'No fee from gifts',
              body: 'Nothing is added to or taken from your donation.',
            },
          ].map((item) => (
            <div key={item.title}>
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Check />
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

            <section aria-labelledby="funding-heading" className="mt-14">
              <h2 id="funding-heading" className="eyebrow">
                What the appeal funds
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                As described by {p.name}. We do not invent a budget for a
                partner; their published accounts are the source of truth.
              </p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {p.funding.map((item) => (
                  <li key={item.label} className="card p-5">
                    <p className="font-semibold text-ink">{item.label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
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
                    PCRF
                  </div>
                  <div>
                    <p className="font-semibold text-ink">{p.name}</p>
                    <p className="text-sm text-muted">{p.legalStatus}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {p.note}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-rule pt-4">
                  <span className="chip text-xs">US 501(c)(3)</span>
                  <span className="chip text-xs">12× four-star Charity Navigator</span>
                  <span className="chip text-xs">Publishes 990s</span>
                </div>
                <div className="mt-4 border-t border-rule pt-4 text-sm leading-relaxed text-muted">
                  Public accounts, annual reports and 990 filings are held on file
                  and checked before a page is published.
                </div>
              </div>
            </section>

            <section aria-labelledby="updates-heading" className="mt-14">
              <h2 id="updates-heading" className="eyebrow">
                Updates from {p.name}
              </h2>
              <ol className="mt-5 space-y-6">
                {p.reports.map((update) => (
                  <li key={update.title} className="border-l-2 border-green/25 pl-5">
                    <p className="text-xs font-medium uppercase tracking-[0.1em] text-muted">
                      {update.date}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-ink">
                      {update.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {update.body}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Source: {p.name}, recorded on file.
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section id="how" aria-labelledby="how-heading" className="mt-16">
              <h2 id="how-heading" className="font-display text-3xl font-semibold text-ink">
                Build a page like this
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                GivePeopleHope builds and hosts fundraising pages for verified
                causes. The organiser pays a setup fee and a monthly fee — never
                a percentage of donations.
              </p>
              <Link href="/apply" className="btn btn-primary mt-6">
                Start a fundraiser
              </Link>
            </section>

            <section aria-labelledby="faq-heading" className="mt-16">
              <h2 id="faq-heading" className="font-display text-3xl font-semibold text-ink">
                Questions people ask
              </h2>
              <div className="mt-4 divide-y divide-rule border-y border-rule">
                {faq.map((item) => (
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
              <p className="eyebrow">The charity</p>
              <p className="mt-2 font-semibold text-ink">{p.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.summary}</p>
              <div className="mt-3 border-t border-rule pt-3 text-xs leading-relaxed text-muted">
                Verified against published accounts and reports before this page
                went live.
              </div>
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
                Report a page and a person will look at it.
              </p>
              <a
                href={`mailto:${site.safetyEmail}?subject=${encodeURIComponent(
                  `Concern: ${campaign.title}`
                )}`}
                className="mt-2 inline-block text-sm font-semibold text-green hover:underline"
              >
                Report this page →
              </a>
            </div>
          </aside>
        </div>
      </div>

      <section className="mt-16 bg-green-deep">
        <div className="wrap flex flex-col items-start gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold text-paper sm:text-4xl">
              Give directly to {p.name}.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/70">
              Collected here, recorded here, released to the cause. GivePeopleHope
              takes no fee from donations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href={`/c/${campaign.slug}/donate`} className="btn btn-amber">
              Donate to this appeal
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
