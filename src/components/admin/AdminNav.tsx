import Link from 'next/link'

export function AdminNav() {
  return (
    <nav className="mt-6 flex flex-wrap gap-5 border-b border-rule pb-3 text-sm" aria-label="Admin sections">
      <Link href="/admin" className="text-ink underline decoration-green decoration-2 underline-offset-4">
        Overview
      </Link>
      <Link href="/admin/applications" className="text-muted hover:text-green">
        Applications
      </Link>
    </nav>
  )
}
