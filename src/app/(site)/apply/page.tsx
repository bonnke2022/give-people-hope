import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ApplyForm } from '@/components/apply/ApplyForm'
import { DecorShell } from '@/components/decor/DecorShell'
import { getSupabaseServer } from '@/lib/supabase/server'
import { isAdminEmail } from '@/lib/supabase/env'

export const metadata: Metadata = {
  title: 'Start a fundraiser',
  description:
    'Apply to have a verified fundraising page built for your cause. We publish a small number of campaigns at a time, and every one is checked by a person.',
  alternates: { canonical: '/apply' },
}

const required = [
  'A named person or organisation who will be accountable for the money.',
  'A government ID for the person signing, and a registration document if the cause is an organisation.',
  'A verifiable way to confirm the cause and who is accountable for it.',
  'A simple budget with quotes or invoices for the main items.',
  'Photos you have the right to use, and consent from anyone identifiable in them.',
  'Someone who will post an update when something changes, including if the plan fails.',
]

const notAccepted = [
  'Crypto wallets or payouts of any kind.',
  'Causes where we cannot verify the organiser or the cause.',
  'Anonymous appeals with no accountable person.',
  'Political campaign funds or party financing.',
  'Anything that routes donations outside GivePeopleHope.',
]

const steps = [
  {
    title: 'You send the basics',
    body: 'Who you are, who the money is for, what it buys, and how people can reach you. A short email is enough to start.',
  },
  {
    title: 'We verify',
    body: 'A call, the documents above, and a check that the budget matches real quotes. This usually takes a few days.',
  },
  {
    title: 'We build it together',
    body: 'We write, photograph and build the page with you. It goes live only when you approve it and the payment account is ready.',
  },
]

export default async function ApplyPage() {
  const supabase = await getSupabaseServer()
  const { data } = supabase ? await supabase.auth.getUser() : { data: { user: null } }
  if (!data.user) redirect('/login?next=/apply')
  if (isAdminEmail(data.user.email)) redirect('/admin')

  // If an application already exists, don't show a second form.
  const { data: existing } = supabase
    ? await supabase
        .from('applications')
        .select('id,status,cause_title,created_at')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()
    : { data: null }

  return (
    <DecorShell variant="apply">
      <section className="border-b border-rule bg-sand/40">
        <div className="wrap py-12 lg:py-16">
          <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow">For organisers</p>
              <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                Start a fundraiser.
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                We build a page for your cause, verify it, and host it. Donations
                are collected and tracked here — we never take a percentage.
              </p>
              <div className="mt-6">
                <Link href="#apply-form" className="btn btn-primary">
                  Start your application
                </Link>
              </div>
              <p className="mt-3 text-xs text-muted">
                Demo build — applications are not being processed yet. The process
                below is the one we will run.
              </p>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-rule bg-paper">
              <Image
                src="/images/rural-road.jpg"
                alt="A quiet road running toward open country"
                width={960}
                height={640}
                sizes="(min-width: 1024px) 22rem, 100vw"
                className="h-56 w-full object-cover sm:h-64 lg:h-72"
              />
              <figcaption className="border-t border-rule px-3 py-2 text-[0.6875rem] text-muted">
                Illustrative photo · StockSnap · CC0
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-16">
        <div>
          <div id="apply-form" className="scroll-mt-24">
            {existing ? (
              <div className="card p-6 sm:p-8">
                <p className="eyebrow">Application on file</p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-ink">
                  You already have an application.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  {existing.cause_title ? <>“{existing.cause_title}” is </> : 'Your application is '}
                  currently <span className="font-semibold text-ink">{String(existing.status).replace('_', ' ')}</span>.
                  {existing.status === 'draft'
                    ? ' You can continue it from your account.'
                    : ' We’ll review it by hand. You can track its status from your account.'}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/account" className="btn btn-primary">
                    {existing.status === 'draft' ? 'Continue application' : 'Track application'}
                  </Link>
                  <Link href="/browse" className="btn btn-ghost">
                    Browse causes
                  </Link>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  One application at a time for now. If you need to change details, reply to us and we’ll help.
                </p>
              </div>
            ) : (
              <ApplyForm />
            )}
          </div>
          <section aria-labelledby="process-heading">
            <h2 id="process-heading" className="font-display text-3xl font-semibold text-ink">
              How it works
            </h2>
            <ol className="mt-6 space-y-5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-soft font-display text-sm font-semibold text-green-deep">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="requirements" aria-labelledby="requirements-heading" className="mt-14">
            <h2
              id="requirements-heading"
              className="font-display text-3xl font-semibold text-ink"
            >
              What you will need
            </h2>
            <ul className="mt-5 space-y-3">
              {required.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-green"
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
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="declined-heading" className="mt-14">
            <h2 id="declined-heading" className="font-display text-3xl font-semibold text-ink">
              What we do not accept
            </h2>
            <ul className="mt-5 space-y-2.5">
              {notAccepted.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-2 h-1 w-4 shrink-0 bg-danger/70" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cost-heading" className="mt-14">
            <h2 id="cost-heading" className="font-display text-3xl font-semibold text-ink">
              What it costs
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              A one-off setup fee and a monthly hosting fee, agreed before we
              build anything. No percentage of donations, no per-donation
              charge from us.
            </p>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <p className="eyebrow">Straight answer</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              We publish a small number of campaigns at a time, because a person
              checks each one. If we cannot verify your cause, we will say so
              plainly rather than publish something we cannot stand behind.
            </p>
          </div>
          <div className="card p-5">
            <p className="eyebrow">Not sure yet?</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Read how verification works, or look at a live page first.
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/safety"
                className="text-sm font-semibold text-green hover:underline"
              >
                Trust &amp; safety →
              </Link>
              <Link
                href="/browse"
                className="text-sm font-semibold text-green hover:underline"
              >
                Browse causes →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </DecorShell>
  )
}
