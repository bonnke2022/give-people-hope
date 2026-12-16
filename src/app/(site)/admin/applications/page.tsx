import { redirect } from 'next/navigation'
import { AdminNav } from '@/components/admin/AdminNav'
import { ApplicationStatusControl, type ApplicationStatus } from '@/components/admin/ApplicationStatusControl'
import { SignOutButton } from '@/components/auth/SignOutButton'
import { isAdminEmail } from '@/lib/supabase/env'
import { getSupabaseAdmin, getSupabaseServer } from '@/lib/supabase/server'

export const metadata = { title: 'Applications review' }

type Row = {
  id: string
  created_at: string
  status: ApplicationStatus
  full_name: string
  email: string
  organisation: string | null
  country: string
  cause_title: string
  cause_summary: string
  target_amount_usd: number | null
  website_or_social: string | null
  payout_notes: string | null
}

export default async function AdminApplicationsPage() {
  const auth = await getSupabaseServer()
  const { data } = auth ? await auth.auth.getUser() : { data: { user: null } }
  if (!data.user) redirect('/login?next=/admin/applications')
  if (!isAdminEmail(data.user.email)) redirect('/account?notice=admin_only')

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return (
      <div className="wrap py-16">
        <p className="eyebrow">Admin</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Supabase not connected</h1>
        <p className="mt-3 text-sm text-muted">
          Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY (or legacy
          SUPABASE_SERVICE_ROLE_KEY) in .env.local.
        </p>
      </div>
    )
  }

  const { data: rows, error } = await supabase
    .from('applications')
    .select(
      'id,created_at,status,full_name,email,organisation,country,cause_title,cause_summary,target_amount_usd,website_or_social,payout_notes',
    )
    .order('created_at', { ascending: false })
    .limit(100)

  const applications = (rows as Row[] | null) ?? []

  return (
    <div className="wrap py-12 lg:py-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Applications</h1>
          <p className="mt-2 text-sm text-muted">
            Newest first. Manual review only. Status changes are saved immediately.
          </p>
        </div>
        <SignOutButton />
      </div>
      <AdminNav />

      {error && <p className="mt-4 text-sm text-danger">Could not load applications.</p>}
      <div className="mt-8 space-y-4">
        {applications.length === 0 && !error && (
          <p className="text-sm text-muted">No applications yet.</p>
        )}
        {applications.map((r) => (
          <article key={r.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  {new Date(r.created_at).toLocaleString()} · {r.status}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-ink">{r.cause_title}</h2>
                <p className="mt-1 text-sm text-muted">
                  {r.full_name}
                  {r.organisation ? ` · ${r.organisation}` : ''} · {r.country} · {r.email}
                </p>
              </div>
              {r.target_amount_usd ? (
                <p className="text-sm font-medium text-ink">${r.target_amount_usd.toLocaleString()} USD</p>
              ) : null}
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted">{r.cause_summary}</p>
            {(r.website_or_social || r.payout_notes) && (
              <div className="mt-3 space-y-1 text-xs text-muted">
                {r.website_or_social && (
                  <p>
                    <span className="font-medium text-ink">Link:</span> {r.website_or_social}
                  </p>
                )}
                {r.payout_notes && (
                  <p>
                    <span className="font-medium text-ink">Notes:</span> {r.payout_notes}
                  </p>
                )}
              </div>
            )}
            <ApplicationStatusControl id={r.id} status={r.status} />
          </article>
        ))}
      </div>
    </div>
  )
}
