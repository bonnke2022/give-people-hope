import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap flex flex-col items-start py-20 lg:py-28">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 max-w-xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
        This page isn’t here.
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
        The link may be old, or the campaign may have been paused. The causes
        that are live are on the browse page.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/browse" className="btn btn-primary">
          Browse causes
        </Link>
        <Link href="/" className="btn btn-ghost">
          Go home
        </Link>
      </div>
    </div>
  )
}
