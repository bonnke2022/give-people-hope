import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthForm } from '@/components/auth/AuthForm'
import { DecorShell } from '@/components/decor/DecorShell'
import { ArrowLeftIcon } from '@/components/icons/UiIcons'

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in to manage your Give People Hope fundraiser applications.',
  alternates: { canonical: '/login' },
}

type Search = { next?: string; error?: string; notice?: string }

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Search>
}) {
  const sp = await searchParams

  return (
    <DecorShell variant="login">
      <div className="wrap flex min-h-[70vh] flex-col justify-center py-16">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-green">
          <ArrowLeftIcon />
          Back to home
        </Link>
        <div className="mx-auto w-full max-w-md">
          {sp.error === 'callback' && (
            <p className="mb-4 rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger">
              Sign-in could not be completed. Please try again.
            </p>
          )}
          <AuthForm mode="login" next={sp.next} notice={sp.notice} />
        </div>
      </div>
    </DecorShell>
  )
}
