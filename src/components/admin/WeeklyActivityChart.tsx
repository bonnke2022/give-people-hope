import type { WeekDay } from '@/lib/admin/metrics'

type Props = {
  days: WeekDay[]
}

export function WeeklyActivityChart({ days }: Props) {
  const peak = Math.max(1, ...days.map((day) => day.count))

  return (
    <section className="admin-card p-5 lg:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-semibold">Applications this week</h2>
          <p className="mt-1 text-sm text-muted">Submitted in the last seven days.</p>
        </div>
        <span className="chip">Live data</span>
      </div>

      <div className="mt-7 flex h-40 items-end gap-2 sm:gap-3">
        {days.map((day) => {
          const height = day.count === 0 ? 0 : Math.max(10, Math.round((day.count / peak) * 100))
          return (
            <div key={day.key} className="flex h-full flex-1 flex-col items-center gap-2">
              <div className="flex h-28 w-full items-end rounded-lg bg-sand/70">
                <div
                  className="w-full rounded-lg bg-green transition-[height]"
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className="text-[11px] font-medium text-muted">{day.label}</span>
              <span className="sr-only">{day.count}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
