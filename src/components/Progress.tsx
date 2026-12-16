export function Progress({
  value,
  label,
  tone = 'green',
}: {
  value: number
  label: string
  tone?: 'green' | 'amber'
}) {
  const clamped = Math.max(0, Math.min(100, value))

  return (
    <div
      className="h-2.5 w-full overflow-hidden rounded-full bg-sand"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-label={label}
    >
      <div
        className={`h-full rounded-full ${
          tone === 'amber' ? 'bg-amber' : 'bg-green'
        }`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
