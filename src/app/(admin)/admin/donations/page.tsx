import type { Metadata } from 'next'
import { AdminEmpty } from '@/components/admin/AdminEmpty'
import { requireAdmin } from '@/lib/admin/guard'

export const metadata: Metadata = {
  title: 'Donations',
  description: 'In-house donation records, once payments are connected.',
}

export default async function AdminDonationsPage() {
  await requireAdmin('/admin/donations')

  return (
    <AdminEmpty
      title="Donations"
      description="Payments are not connected yet. Donations will be collected in-house on Give People Hope, with no percentage taken from a gift and no outside checkout links."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] text-muted uppercase">Total given</p>
          <p className="admin-num mt-2 font-display text-3xl font-semibold">—</p>
        </div>
        <div>
          <p className="text-xs font-medium tracking-[0.12em] text-muted uppercase">Gifts</p>
          <p className="admin-num mt-2 font-display text-3xl font-semibold">—</p>
        </div>
        <div>
          <p className="text-xs font-medium tracking-[0.12em] text-muted uppercase">Rail</p>
          <p className="mt-2 font-display text-3xl font-semibold text-muted">Not set</p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        No fake totals are shown. International donors come first; there is no Nigeria rail and no
        crypto support yet.
      </p>
    </AdminEmpty>
  )
}
