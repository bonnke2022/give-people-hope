import { createServerClient } from '@supabase/ssr'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'
import {
  getPublishableKey,
  getSecretKey,
  getSupabaseUrl,
} from './env'

/**
 * Server-only admin client. Uses the secret/server key and bypasses RLS.
 * Never expose this key to the browser.
 */
export function getSupabaseAdmin() {
  const url = getSupabaseUrl()
  const key = getSecretKey()
  if (!url || !key) return null
  return createSupabaseClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

/** Server client bound to the signed-in user's cookies. */
export async function getSupabaseServer() {
  const url = getSupabaseUrl()
  const key = getPublishableKey()
  if (!url || !key) return null

  const cookieStore = await cookies()
  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        } catch {
          // Server Components cannot write cookies. Middleware handles refresh.
        }
      },
    },
  })
}
