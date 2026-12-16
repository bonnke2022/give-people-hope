// Static NEXT_PUBLIC references are required here: Next.js only inlines
// process.env.NEXT_PUBLIC_* when accessed literally, not through a variable key.
const publicUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const publicKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

function firstServerEnv(...names: string[]) {
  for (const name of names) {
    const value = process.env[name]
    if (value && value.trim()) return value.trim()
  }
  return undefined
}

export function getSupabaseUrl() {
  return publicUrl?.trim() || firstServerEnv('SUPABASE_URL') || undefined
}

/** Public key. Safe in the browser. Used by auth client and middleware. */
export function getPublishableKey() {
  return publicKey?.trim() || undefined
}

/** Secret key. Server only. Bypasses RLS. */
export function getSecretKey() {
  return firstServerEnv('SUPABASE_SECRET_KEY', 'SUPABASE_SERVICE_ROLE_KEY')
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
