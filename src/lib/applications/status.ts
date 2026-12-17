/** Canonical list shared by the API, admin controls and dashboard counts. */
export const applicationStatuses = [
  'new',
  'reviewing',
  'draft',
  'submitted',
  'needs_info',
  'approved',
  'declined',
  'published',
  'paused',
] as const

export type ApplicationStatus = (typeof applicationStatuses)[number]

export const statusLabels: Record<ApplicationStatus, string> = {
  new: 'New',
  reviewing: 'Reviewing',
  draft: 'Draft',
  submitted: 'Submitted',
  needs_info: 'Needs info',
  approved: 'Approved',
  declined: 'Declined',
  published: 'Published',
  paused: 'Paused',
}

/** Statuses that still need a person to look at them. */
export const needsReviewStatuses: ApplicationStatus[] = [
  'new',
  'submitted',
  'needs_info',
]
