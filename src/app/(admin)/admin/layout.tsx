import { AdminShell } from '@/components/admin/AdminShell'
import { getSupabaseServer } from '@/lib/supabase/server'

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const auth = await getSupabaseServer()
  const { data } = auth ? await auth.auth.getUser() : { data: { user: null } }
  const email = data.user?.email ?? null

  return <AdminShell email={email}>{children}</AdminShell>
}
