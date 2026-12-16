'use client'

import { createBrowserClient } from '@supabase/ssr'
import { getPublishableKey, getSupabaseUrl } from './env'

/** Browser Supabase client. Uses the publishable key only. */
export function createClient() {
  const url = getSupabaseUrl()
  const key = getPublishableKey()
  if (!url || !key) return null
  return createBrowserClient(url, key)
}
