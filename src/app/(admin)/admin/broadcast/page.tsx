import type { Metadata } from 'next'
import { AdminEmpty } from '@/components/admin/AdminEmpty'
import { requireAdmin } from '@/lib/admin/guard'

export const metadata: Metadata = {
  title: 'Broadcast',
  description: 'Planned organiser messaging from the review console.',
}

export default async function AdminBroadcastPage() {
  await requireAdmin('/admin/broadcast')

  return (
    <AdminEmpty
      title="Broadcast"
      description="Email delivery is not connected yet. When it is, this will be the place to message organisers about review decisions, missing documents, and publishing."
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-display text-xl font-semibold">Compose broadcast</p>
          <p className="mt-2 text-sm text-muted">
            No messages can be sent yet. Nothing here is live.
          </p>
        </div>
        <button type="button" className="btn btn-ghost px-4 py-2 text-sm" disabled>
          Planned
        </button>
      </div>
    </AdminEmpty>
  )
}
