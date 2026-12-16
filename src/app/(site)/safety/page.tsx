import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { DecorShell } from '@/components/decor/DecorShell'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Trust & safety',
  description:
    'How Give People Hope checks a cause before publishing, how the money moves, and how to report something that looks wrong.',
  alternates: { canonical: '/safety' },
}

export default function SafetyPage() {
  return (
    <DecorShell variant="safety">
      <section className="border-b border-rule bg-sand/40">
        <div className="wrap py-12 lg:py-16">
          <p className="eyebrow">Trust &amp; safety</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            The page is checked before it asks you for anything.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Verification is the product. Not a badge, not a checkbox — a person
            looking at documents and asking questions before a campaign goes
            live.
          </p>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-rule bg-paper">
            <Image
              src="/images/library.jpg"
              alt="Books and learning materials on shelves"
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 70rem, 100vw"
              priority
              className="h-44 w-full object-cover sm:h-60 lg:h-64"
            />
            <figcaption className="border-t border-rule px-3 py-2 text-[0.6875rem] text-muted">
              Illustrative photo · StockSnap · CC0
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-16">
        <div className="max-w-3xl">
          <section aria-labelledby="check-heading">
            <h2 id="check-heading" className="font-display text-3xl font-semibold text-ink">
              What we check
            </h2>
            <ul className="mt-5 space-y-4">
              {[
                {
                  title: 'A real, accountable person',
                  body: 'A government ID for whoever signs, and a registration document if the cause is an organisation. We speak to them before publishing.',
                },
                {
                  title: 'A bank account in the cause’s name',
                  body: 'Donations settle there. We do not accept a borrowed personal account or a third party’s wallet.',
                },
                {
                  title: 'A budget that matches quotes',
                  body: 'The main line items need a quote or invoice. The organiser publishes the budget on the page.',
                },
                {
                  title: 'Photos and consent',
                  body: 'The organiser must have the right to use every image, and consent from anyone identifiable. We ask for it in writing.',
                },
                {
                  title: 'A commitment to update',
                  body: 'If the plan changes or the money is spent differently, the organiser posts a public update. That is a condition of publishing.',
                },
              ].map((item) => (
                <li key={item.title} className="rounded-2xl border border-rule bg-white p-5">
                  <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="money-heading" className="mt-14">
            <h2 id="money-heading" className="font-display text-3xl font-semibold text-ink">
              How the money moves
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Donations are collected on GivePeopleHope and tracked to the appeal. There are three steps.
            </p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                {
                  step: 'Donor',
                  body: 'Gives by card, bank transfer or wallet on the cause’s page.',
                },
                {
                  step: 'Payment provider',
                  body: 'The cause’s own provider (for example Paystack, Flutterwave or Donorbox) handles the payment and sends the receipt.',
                },
                {
                  step: 'Cause’s account',
                  body: 'Funds are released to the verified cause and the organiser posts updates.',
                },
              ].map((item, index) => (
                <li key={item.step} className="rounded-2xl bg-sand p-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-green">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-ink">{item.step}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              We never add a platform fee to a donation and we never take a percentage of what is raised.
            </p>
          </section>

          <section aria-labelledby="limits-heading" className="mt-14">
            <h2 id="limits-heading" className="font-display text-3xl font-semibold text-ink">
              What we cannot promise
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Verification means we have checked who is asking and what the
              money is for. It is not a guarantee that a project will succeed,
              that costs will not change, or that a cause is tax-deductible.
              Those depend on the organiser and their registration.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Refunds and disputes are handled under the payment terms shown
              at checkout. If a campaign stops being honest,
              we pause the page, ask for receipts, and require a public
              explanation. Where fraud is suspected, we refer it to the
              authorities.
            </p>
          </section>

          <section id="report" aria-labelledby="report-heading" className="mt-14">
            <h2 id="report-heading" className="font-display text-3xl font-semibold text-ink">
              Report something
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              If a page feels wrong — pressure to pay off-platform, a request
              for crypto, a story that keeps changing, or a cause you believe
              is false — tell us. Include the campaign link and what you
              noticed. A person reads it.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.safetyEmail}?subject=${encodeURIComponent(
                  'Report a campaign'
                )}`}
                className="btn btn-primary"
              >
                Email the safety team
              </a>
              <Link href="/browse" className="btn btn-ghost">
                Back to causes
              </Link>
            </div>
            <p className="mt-3 text-xs text-muted">
              Demo build — this mailbox is not live yet.
            </p>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <p className="eyebrow">Red flags</p>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
              <li>Someone asks you to pay outside the page.</li>
              <li>A request for crypto, gift cards or a wire transfer.</li>
              <li>A story that changes each time you ask a question.</li>
              <li>A page with no named organiser and no updates.</li>
            </ul>
          </div>
          <div className="card p-5">
            <p className="eyebrow">Privacy</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Verification documents are kept private and used only for
              checking a cause. Payment details are handled securely at
              checkout; we do not display card numbers here.
            </p>
          </div>
        </aside>
      </div>
    </DecorShell>
  )
}
