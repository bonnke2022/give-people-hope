import Link from 'next/link'

type Props = {
  name: string | null
  email: string | null
}

function getInitials(name: string | null, email: string | null) {
  const source = name?.trim() || email?.split('@')[0] || ''
  const parts = source.split(/[\s._-]+/).filter(Boolean)
  if (parts.length === 0) return '?'
  return parts.length === 1
    ? parts[0].slice(0, 2).toUpperCase()
    : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

/** Desktop account link: initials in a circle, like Google's account chip. */
export function AccountAvatar({ name, email }: Props) {
  const label = name?.trim() || email || 'Your account'

  return (
    <Link
      href="/account"
      aria-label={`Your account: ${label}`}
      title={label}
      className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-green/20 bg-green-soft font-display text-sm font-semibold text-green-deep transition hover:border-green/40 hover:bg-green-soft/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green lg:flex"
    >
      {getInitials(name, email)}
    </Link>
  )
}
