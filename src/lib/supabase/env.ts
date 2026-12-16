export function firstEnv(...names: string[]) {
  for (const name of names) {
    const value = process.env[name]
    if (value && value.trim()) return value.trim()
  }
  return undefined
}

export function getSupabaseUrl() {
  return firstEnv('NEXT_PUBLIC_SUPABASE_URL', 'SUPABASE_URL')
}

/** Public key. Safe in the browser. Used by auth client and middleware. */
export function getPublishableKey() {
  return firstEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'NEXT_PUBLIC_SUPABASE_ANON_KEY')
}

/** Secret key. Server only. Bypasses RLS. */
export function getSecretKey() {
  return firstEnv('SUPABASE_SECRET_KEY', 'SUPABASE_SERVICE_ROLE_KEY')
}

/** Comma-separated admin emails, e.g. owner@example.com,helper@example.com */
export function getAdminEmails() {
  return (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

export function isAdminEmail(email?: string | null) {
  if (!email) return false
  return getAdminEmails().includes(email.trim().toLowerCase())
}
