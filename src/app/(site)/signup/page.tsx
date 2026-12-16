import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthForm } from '@/components/auth/AuthForm'
import { DecorShell } from '@/components/decor/DecorShell'
import { ArrowLeftIcon } from '@/components/icons/UiIcons'

export const metadata: Metadata = {
  title: 'Create an organiser account',
  description: 'Create an account to apply for a verified Give People Hope fundraiser.',
  alternates: { canonical: '/signup' },
}

type Search = { next?: string; notice?: string }

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<Search>
}) {
  const sp = await searchParams

  return (
    <DecorShell variant="signup">
      <div className="wrap flex min-h-[70vh] flex-col justify-center py-16">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-green">
          <ArrowLeftIcon />
          Back to home
        </Link>
        <div className="mx-auto w-full max-w-md">
          <AuthForm mode="signup" next={sp.next} notice={sp.notice} />
        </div>
      </div>
    </DecorShell>
  )
}
