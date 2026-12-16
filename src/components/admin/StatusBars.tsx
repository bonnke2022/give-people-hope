import type { ApplicationStatus } from '@/lib/admin/metrics'

type Props = {
  statuses: Record<ApplicationStatus, number>
  total: number
}

const rows: Array<{ status: ApplicationStatus; label: string; color: string }> = [
  { status: 'new', label: 'New', color: 'bg-[#f0b24c]' },
  { status: 'reviewing', label: 'Reviewing', color: 'bg-green' },
  { status: 'approved', label: 'Approved', color: 'bg-green-deep' },
  { status: 'declined', label: 'Declined', color: 'bg-danger' },
]

export function StatusBars({ statuses, total }: Props) {
  return (
    <section className="admin-card p-5 lg:p-6">
      <h2 className="font-display text-xl font-semibold">Review pipeline</h2>
      <p className="mt-1 text-sm text-muted">
        {total === 0 ? 'No applications yet.' : 'Applications by current status.'}
      </p>

      <div className="mt-6 space-y-5">
        {rows.map(({ status, label, color }) => {
          const percent = total === 0 ? 0 : Math.round((statuses[status] / total) * 100)
          return (
            <div key={status}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-ink">{label}</span>
                <span className="admin-num text-sm text-muted">
                  {statuses[status]} · {percent}%
                </span>
              </div>
              <div
                className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-sand"
                role="img"
                aria-label={`${label}: ${statuses[status]} of ${total}`}
              >
                <div
                  className={`h-full rounded-full ${color}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
