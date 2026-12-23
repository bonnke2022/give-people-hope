import Link from 'next/link'
import { getOwnLatestApplication } from '@/lib/applications/server'

type Props = {
  className?: string
  source?: string
}

/**
 * Context-aware organiser CTA.
 * - admin: hidden (admins review, they don't apply)
 * - has an application (draft/submitted/reviewing/needs_info/approved/published/paused/declined): track it
 * - no application: start one
 */
export async function ApplyCta({ className = 'btn btn-primary', source }: Props) {
  const { email, isAdmin, application } = await getOwnLatestApplication()
  if (isAdmin) return null

  const hasApplication = Boolean(application)
  const href = hasApplication ? '/account' : email ? '/apply' : '/login?next=/apply'
  const label = hasApplication
    ? application?.status === 'draft'
      ? 'Continue your application'
      : 'Track your application'
    : 'Start a fundraiser'

  return (
    <Link href={href} className={className} data-cta-source={source}>
      {label}
    </Link>
  )
}
