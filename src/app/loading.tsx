import { Mark } from '@/components/Mark'

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 py-16 text-center">
      <Mark className="h-16 w-16" />
      <p className="mt-6 font-display text-2xl font-semibold text-ink">
        Give People Hope
      </p>
      <div className="hope-loader mt-7" role="progressbar" aria-label="Loading" />
      <p className="mt-5 text-sm font-medium text-muted">Loading…</p>
    </div>
  )
}
