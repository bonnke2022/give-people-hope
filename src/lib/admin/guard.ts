import { redirect } from 'next/navigation'
import { isAdminEmail } from '@/lib/supabase/env'
import { getSupabaseServer } from '@/lib/supabase/server'

/** Server-side gate for every page in the admin route group. */
export async function requireAdmin(next: string) {
  const auth = await getSupabaseServer()
  const { data } = auth ? await auth.auth.getUser() : { data: { user: null } }

  if (!data.user) redirect(`/login?next=${encodeURIComponent(next)}`)
  if (!isAdminEmail(data.user.email)) redirect('/account?notice=admin_only')

  return data.user
}
