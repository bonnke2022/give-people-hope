type Accent = 'green' | 'gold' | 'plain'

const accents: Record<Accent, string> = {
  green: 'text-green',
  gold: 'text-[#a36b16]',
  plain: 'text-ink',
}

type Props = {
  label: string
  value: string | number
  note: string
  accent?: Accent
}

export function StatCard({ label, value, note, accent = 'plain' }: Props) {
  return (
    <article className="admin-card p-5">
      <p className="text-xs font-medium tracking-[0.12em] text-muted uppercase">{label}</p>
      <p className={`admin-num mt-3 font-display text-4xl font-semibold ${accents[accent]}`}>
        {value}
      </p>
      <p className="mt-2 text-sm text-muted">{note}</p>
    </article>
  )
}
