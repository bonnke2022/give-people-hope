type Props = {
  eyebrow?: string
  title: string
  description: string
  children?: React.ReactNode
}

export function AdminEmpty({
  eyebrow = 'Admin',
  title,
  description,
  children,
}: Props) {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-3 font-display text-3xl font-semibold">{title}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>
      {children ? <div className="admin-card mt-7 p-6">{children}</div> : null}
    </div>
  )
}
