import Link from 'next/link'
import { redirect } from 'next/navigation'
import { AdminNav } from '@/components/admin/AdminNav'
import { SignOutButton } from '@/components/auth/SignOutButton'
import { isAdminEmail } from '@/lib/supabase/env'
import { getSupabaseAdmin, getSupabaseServer } from '@/lib/supabase/server'

export const metadata = { title: 'Admin overview' }

export default async function AdminPage() {
  const auth = await getSupabaseServer()
  const { data } = auth ? await auth.auth.getUser() : { data: { user: null } }
  if (!data.user) redirect('/login?next=/admin')
  if (!isAdminEmail(data.user.email)) redirect('/account?notice=admin_only')

  const supabase = getSupabaseAdmin()
  let counts = { new: 0, reviewing: 0, approved: 0, declined: 0 }
  if (supabase) {
    const { data: rows } = await supabase.from('applications').select('status')
    for (const row of rows ?? []) {
      const status = row.status as keyof typeof counts
      if (status in counts) counts[status] += 1
    }
  }

  return (
    <div className="wrap py-12 lg:py-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Review overview</h1>
          <p className="mt-2 text-sm text-muted">Signed in as {data.user.email}.</p>
        </div>
        <SignOutButton />
      </div>
      <AdminNav />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(Object.keys(counts) as Array<keyof typeof counts>).map((status) => (
          <div key={status} className="card p-5">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{status}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-ink">{counts[status]}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-rule bg-sand/40 p-6">
        <h2 className="font-display text-xl font-semibold text-ink">Next step</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Review each application, ask for documents, then move its status forward.
        </p>
        <Link href="/admin/applications" className="btn btn-primary mt-5">
          Open applications
        </Link>
      </div>
    </div>
  )
}
