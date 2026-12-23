import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { SignOutButton } from '@/components/auth/SignOutButton'
import { ArrowRightIcon } from '@/components/icons/UiIcons'
import { isAdminEmail } from '@/lib/supabase/env'
import { getSupabaseServer } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Your applications',
  description: 'Track the fundraiser applications you have sent to Give People Hope.',
  alternates: { canonical: '/account' },
}

type Search = { notice?: string }

type Application = {
  id: string
  created_at: string
  status: string
  cause_title: string
  cause_summary: string
  target_amount_usd: number | null
}

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<Search>
}) {
  const sp = await searchParams
  const supabase = await getSupabaseServer()
  const { data } = supabase ? await supabase.auth.getUser() : { data: { user: null } }
  if (!data.user) redirect('/login?next=/account')

  const isAdmin = isAdminEmail(data.user.email)

  const name =
    typeof data.user.user_metadata?.full_name === 'string'
      ? data.user.user_metadata.full_name
      : data.user.email

  const { data: applications, error: applicationsError } = supabase
    ? await supabase
        .from('applications')
        .select('id,created_at,status,cause_title,cause_summary,target_amount_usd')
        .order('created_at', { ascending: false })
    : { data: null, error: null }

  return (
    <div className="wrap py-12 lg:py-16">
      {sp.notice === 'admin_only' && (
        <p className="mb-6 rounded-xl border border-rule bg-sand/50 px-4 py-3 text-sm text-muted">
          That area is for the review team only.
        </p>
      )}

      {isAdmin && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green/20 bg-green-soft/60 px-5 py-4">
          <div>
            <p className="font-display text-lg font-semibold text-ink">Review team access</p>
            <p className="mt-1 text-sm text-muted">Your account is on the admin allowlist.</p>
          </div>
          <Link href="/admin" className="btn btn-primary">
            Open admin panel
            <ArrowRightIcon />
          </Link>
        </div>
      )}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Your account</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Hello, {name}.</h1>
          <p className="mt-2 text-sm text-muted">Applications you have sent are tracked here.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!isAdmin && (!applications || applications.length === 0) ? (
            <Link href="/apply" className="btn btn-primary">Start an application</Link>
          ) : !isAdmin && applications?.some((a) => a.status === 'draft') ? (
            <Link href="/apply" className="btn btn-primary">Continue application</Link>
          ) : null}
          <SignOutButton />
        </div>
      </div>

      <div className="mt-10 space-y-4">
        {applicationsError ? (
          <div className="card border-danger/30 p-6">
            <p className="font-display text-xl font-semibold text-ink">Could not load applications.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Your session is signed in, but the database would not return your rows. This is usually a row-access policy issue. Refresh once; if it stays broken, the Supabase policy needs checking.
            </p>
          </div>
        ) : null}

        {!applicationsError && (!applications || applications.length === 0) && (
          <div className="card p-6">
            <p className="font-display text-xl font-semibold text-ink">No applications yet.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              When you apply for a fundraiser, you will be able to see its review status here.
            </p>
          </div>
        )}

        {(applications as Application[] | null)?.map((application) => {
          const isApproved = ['approved', 'published', 'paused'].includes(application.status)
          const isInReview = ['new', 'reviewing', 'submitted', 'needs_info'].includes(application.status)
          return (
          <article key={application.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  {new Date(application.created_at).toLocaleDateString()} · {application.status.replace('_', ' ')}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-ink">{application.cause_title || 'Untitled application'}</h2>
              </div>
              {application.target_amount_usd ? (
                <p className="text-sm font-medium text-ink">
                  ${application.target_amount_usd.toLocaleString()} USD target
                </p>
              ) : null}
            </div>
            {application.cause_summary ? (
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                {application.cause_summary}
              </p>
            ) : null}

            <div className="mt-4 rounded-xl border border-rule bg-sand/50 px-4 py-3">
              {isApproved ? (
                <>
                  <p className="text-sm font-semibold text-ink">Approved.</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Your application passed review. The next step is setting up your fundraiser page and payout details with our team — we’ll guide this in the product (payout setup is not connected yet).
                  </p>
                </>
              ) : isInReview ? (
                <>
                  <p className="text-sm font-semibold text-ink">In review.</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    A person reviews every application before anything is published. No action needed right now.
                  </p>
                </>
              ) : application.status === 'declined' ? (
                <>
                  <p className="text-sm font-semibold text-ink">Not approved.</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    This application was not approved. If you believe something was missed, contact us and we’ll explain plainly.
                  </p>
                </>
              ) : application.status === 'draft' ? (
                <>
                  <p className="text-sm font-semibold text-ink">Draft.</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">You can continue where you left off.</p>
                  <Link href="/apply" className="mt-3 inline-flex text-sm font-semibold text-green hover:underline">Continue application →</Link>
                </>
              ) : null}
            </div>
          </article>
        )})}      </div>
    </div>
  )
}
