import type { Metadata } from 'next'
import Link from 'next/link'
import { QuickLinks } from '@/components/admin/QuickLinks'
import { StatCard } from '@/components/admin/StatCard'
import { StatusBars } from '@/components/admin/StatusBars'
import { WeeklyActivityChart } from '@/components/admin/WeeklyActivityChart'
import { ArrowRightIcon } from '@/components/icons/UiIcons'
import { requireAdmin } from '@/lib/admin/guard'
import { getAdminMetrics } from '@/lib/admin/metrics'

export const metadata: Metadata = {
  title: 'Admin overview',
  description: 'Give People Hope review dashboard.',
}

export default async function AdminPage() {
  await requireAdmin('/admin')
  const metrics = await getAdminMetrics()

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Overview</p>
          <h1 className="mt-3 font-display text-3xl font-semibold">Review dashboard</h1>
          <p className="mt-2 text-sm text-muted">
            A calm view of what needs a human decision.
          </p>
        </div>
        <Link href="/admin/applications" className="btn btn-primary">
          Review queue
          <ArrowRightIcon />
        </Link>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Applications"
          value={metrics.totalApplications}
          note="All submitted causes"
          accent="green"
        />
        <StatCard
          label="Needs review"
          value={metrics.needsReview}
          note="New, submitted or needs info"
          accent="gold"
        />
        <StatCard
          label="Approved"
          value={metrics.statuses.approved}
          note="Cleared by review"
          accent="plain"
        />
        <StatCard
          label="Individuals"
          value={metrics.users}
          note="Signed-up accounts"
          accent="plain"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <WeeklyActivityChart days={metrics.weekly} />
        <StatusBars statuses={metrics.statuses} total={metrics.totalApplications} />
      </div>

      <div className="mt-8">
        <QuickLinks />
      </div>
    </div>
  )
}
