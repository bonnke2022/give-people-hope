import type { Metadata } from 'next'
import { ApplicationStatusControl } from '@/components/admin/ApplicationStatusControl'
import { AdminEmpty } from '@/components/admin/AdminEmpty'
import type { ApplicationStatus } from '@/lib/applications/status'
import { requireAdmin } from '@/lib/admin/guard'
import { getSupabaseAdmin } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Applications review',
  description: 'Manually review fundraiser applications.',
}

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
  await requireAdmin('/admin/applications')

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return (
      <AdminEmpty
        title="Supabase not connected"
        description="Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY (or the legacy service-role key) in .env.local, then restart the dev server."
      />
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
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow">Applications</p>
      <h1 className="mt-3 font-display text-3xl font-semibold">Review queue</h1>
      <p className="mt-2 text-sm text-muted">
        Newest first. Manual review only. Status changes are saved immediately.
      </p>

      {error ? <p className="mt-5 text-sm text-danger">Could not load applications.</p> : null}

      <div className="mt-7 space-y-4">
        {applications.length === 0 && !error ? (
          <div className="admin-card p-6">
            <p className="font-display text-xl font-semibold">No applications yet.</p>
            <p className="mt-2 text-sm text-muted">
              Submitted causes will appear here for review.
            </p>
          </div>
        ) : null}

        {applications.map((row) => (
          <article key={row.id} className="admin-card p-5 lg:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-muted uppercase">
                  {new Date(row.created_at).toLocaleString()} · {row.status}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-ink">{row.cause_title}</h2>
                <p className="mt-1 text-sm text-muted">
                  {row.full_name}
                  {row.organisation ? ` · ${row.organisation}` : ''} · {row.country} · {row.email}
                </p>
              </div>
              {row.target_amount_usd ? (
                <p className="admin-num text-sm font-medium text-ink">
                  ${row.target_amount_usd.toLocaleString()} USD
                </p>
              ) : null}
            </div>

            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted">
              {row.cause_summary}
            </p>

            {row.website_or_social || row.payout_notes ? (
              <div className="mt-3 space-y-1 text-xs text-muted">
                {row.website_or_social ? (
                  <p>
                    <span className="font-medium text-ink">Link:</span> {row.website_or_social}
                  </p>
                ) : null}
                {row.payout_notes ? (
                  <p>
                    <span className="font-medium text-ink">Notes:</span> {row.payout_notes}
                  </p>
                ) : null}
              </div>
            ) : null}

            <ApplicationStatusControl id={row.id} status={row.status} />
          </article>
        ))}
      </div>
    </div>
  )
}
