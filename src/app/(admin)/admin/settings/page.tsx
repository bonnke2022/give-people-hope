import type { Metadata } from 'next'
import { AdminEmpty } from '@/components/admin/AdminEmpty'
import { requireAdmin } from '@/lib/admin/guard'
import {
  getAdminEmails,
  getPublishableKey,
  getSecretKey,
  getSupabaseUrl,
} from '@/lib/supabase/env'

export const metadata: Metadata = {
  title: 'Admin settings',
  description: 'Connection and access status for the review console.',
}

export default async function AdminSettingsPage() {
  await requireAdmin('/admin/settings')

  const rows = [
    {
      label: 'Supabase connection',
      value: Boolean(getSupabaseUrl() && getPublishableKey() && getSecretKey())
        ? 'Configured'
        : 'Not configured',
    },
    {
      label: 'Admin allowlist',
      value: getAdminEmails().length > 0 ? 'Configured' : 'Not configured',
    },
    { label: 'Payments', value: 'Not connected' },
    { label: 'Email broadcasts', value: 'Not connected' },
  ]

  return (
    <AdminEmpty
      title="Settings"
      description="Presence only. Secret values are never shown in the review console."
    >
      <div className="divide-y divide-rule">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
            <span className="text-sm font-medium text-ink">{row.label}</span>
            <span
              className={`chip ${
                row.value === 'Configured' ? 'text-green' : 'text-muted'
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </AdminEmpty>
  )
}
