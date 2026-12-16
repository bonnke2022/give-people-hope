import type { Metadata } from 'next'
import { AdminEmpty } from '@/components/admin/AdminEmpty'
import { requireAdmin } from '@/lib/admin/guard'
import { getSupabaseAdmin } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Individuals',
  description: 'Accounts created on Give People Hope.',
}

export default async function AdminIndividualsPage() {
  await requireAdmin('/admin/individuals')

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return (
      <AdminEmpty
        title="Supabase not connected"
        description="Individual accounts cannot be shown until Supabase is configured."
      />
    )
  }

  const { data, error } = await supabase.auth.admin.listUsers({ page: 1, perPage: 100 })
  const users = data?.users ?? []

  return (
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow">Individuals</p>
      <h1 className="mt-3 font-display text-3xl font-semibold">Accounts</h1>
      <p className="mt-2 text-sm text-muted">
        Review-team only. Email addresses are never shown on public pages.
      </p>

      {error ? <p className="mt-5 text-sm text-danger">Could not load accounts.</p> : null}

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {users.length === 0 && !error ? (
          <div className="admin-card p-6 sm:col-span-2 xl:col-span-3">
            <p className="font-display text-xl font-semibold">No accounts yet.</p>
            <p className="mt-2 text-sm text-muted">
              People who sign up will appear here with their confirmation status.
            </p>
          </div>
        ) : null}

        {users.map((user) => (
          <article key={user.id} className="admin-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{user.email || 'No email'}</p>
                <p className="mt-1 text-xs text-muted">
                  Joined {new Date(user.created_at).toLocaleDateString()}
                </p>
              </div>
              <span
                className={`chip shrink-0 ${
                  user.email_confirmed_at ? 'text-green' : 'text-[#a36b16]'
                }`}
              >
                {user.email_confirmed_at ? 'Confirmed' : 'Pending'}
              </span>
            </div>
            <p className="mt-4 text-xs text-muted">
              Last sign-in:{' '}
              {user.last_sign_in_at
                ? new Date(user.last_sign_in_at).toLocaleString()
                : 'Never'}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
