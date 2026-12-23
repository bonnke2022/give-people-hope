import { getSupabaseServer } from '@/lib/supabase/server'
import { isAdminEmail } from '@/lib/supabase/env'
import type { ApplicationStatus } from './status'

export type ApplicationSummary = {
  id: string
  status: ApplicationStatus
}

/**
 * Latest application for the signed-in user (RLS-scoped). Returns null when
 * signed out, when Supabase isn't configured, or when no row exists.
 */
export async function getOwnLatestApplication(): Promise<{
  email: string | null
  isAdmin: boolean
  application: ApplicationSummary | null
}> {
  const supabase = await getSupabaseServer()
  const { data } = supabase ? await supabase.auth.getUser() : { data: { user: null } }
  const user = data.user ?? null
  const email = user?.email ?? null
  const isAdmin = isAdminEmail(email)

  if (!supabase || !user) return { email, isAdmin, application: null }

  const { data: row } = await supabase
    .from('applications')
    .select('id,status')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  return {
    email,
    isAdmin,
    application: row ? { id: row.id, status: row.status as ApplicationStatus } : null,
  }
}
