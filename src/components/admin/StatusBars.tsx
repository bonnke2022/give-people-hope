import {
  applicationStatuses,
  statusLabels,
  type ApplicationStatus,
} from '@/lib/applications/status'

type Props = {
  statuses: Record<ApplicationStatus, number>
  total: number
}

const colors: Record<ApplicationStatus, string> = {
  new: 'bg-[#f0b24c]',
  reviewing: 'bg-green',
  draft: 'bg-sand',
  submitted: 'bg-[#7c9cc4]',
  needs_info: 'bg-[#d98b4a]',
  approved: 'bg-green-deep',
  declined: 'bg-danger',
  published: 'bg-ink',
  paused: 'bg-muted',
}

export function StatusBars({ statuses, total }: Props) {
  return (
    <section className="admin-card p-5 lg:p-6">
      <h2 className="font-display text-xl font-semibold">Review pipeline</h2>
      <p className="mt-1 text-sm text-muted">
        {total === 0 ? 'No applications yet.' : 'Applications by current status.'}
      </p>

      <div className="mt-6 space-y-4">
        {applicationStatuses.map((status) => {
          const percent = total === 0 ? 0 : Math.round((statuses[status] / total) * 100)
          return (
            <div key={status}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-ink">{statusLabels[status]}</span>
                <span className="admin-num text-sm text-muted">
                  {statuses[status]} · {percent}%
                </span>
              </div>
              <div
                className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-sand"
                role="img"
                aria-label={`${statusLabels[status]}: ${statuses[status]} of ${total}`}
              >
                <div
                  className={`h-full rounded-full ${colors[status]}`}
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
