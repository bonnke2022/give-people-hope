import Link from 'next/link'
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/icons/UiIcons'
import { Mark } from '@/components/Mark'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 py-16 text-center">
      <Mark className="h-12 w-12" />
      <p className="mt-8 font-display text-[5rem] font-semibold leading-none tracking-tight text-green sm:text-[7rem]">
        404
      </p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
        This page isn’t here.
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
        The link may be old, or the campaign may have been paused. The causes
        that are live are on the browse page.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/browse" className="btn btn-primary">
          Browse causes
          <ArrowRightIcon />
        </Link>
        <Link href="/" className="btn btn-ghost">
          <ArrowLeftIcon />
          Go home
        </Link>
      </div>
    </div>
  )
}
