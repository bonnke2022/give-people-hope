import { getSupabaseAdmin } from '@/lib/supabase/server'

export type ApplicationStatus = 'new' | 'reviewing' | 'approved' | 'declined'

export type WeekDay = {
  key: string
  label: string
  count: number
}

export type AdminMetrics = {
  totalApplications: number
  statuses: Record<ApplicationStatus, number>
  weekly: WeekDay[]
  users: number
}

const statuses: ApplicationStatus[] = ['new', 'reviewing', 'approved', 'declined']

function dayKey(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function emptyWeek(): WeekDay[] {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - (6 - index))
    return {
      key: dayKey(date),
      label: date.toLocaleDateString('en', { weekday: 'short' }),
      count: 0,
    }
  })
}

/** Real counts only. No demo numbers are generated here. */
export async function getAdminMetrics(): Promise<AdminMetrics> {
  const counts: Record<ApplicationStatus, number> = {
    new: 0,
    reviewing: 0,
    approved: 0,
    declined: 0,
  }
  const weekly = emptyWeek()
  const weekIndex = new Map(weekly.map((day, index) => [day.key, index]))
  let users = 0
  let totalApplications = 0

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return { totalApplications, statuses: counts, weekly, users }
  }

  const { data: applications } = await supabase
    .from('applications')
    .select('status,created_at')
    .limit(1000)

  for (const row of applications ?? []) {
    const status = row.status as ApplicationStatus
    if (statuses.includes(status)) counts[status] += 1
    totalApplications += 1

    if (row.created_at) {
      const created = new Date(row.created_at)
      if (!Number.isNaN(created.getTime())) {
        const index = weekIndex.get(dayKey(created))
        if (index !== undefined) weekly[index].count += 1
      }
    }
  }

  const { data: userData } = await supabase.auth.admin.listUsers({
    page: 1,
    perPage: 1000,
  })
  users = userData
    ? 'total' in userData
      ? userData.total
      : userData.users.length
    : 0

  return { totalApplications, statuses: counts, weekly, users }
}
