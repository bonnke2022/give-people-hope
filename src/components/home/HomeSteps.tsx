const steps = [
  {
    title: 'You apply',
    body: 'Who you are, who the money is for, what it buys, and the documents that prove it.',
  },
  {
    title: 'We verify',
    body: 'A person checks the ID, the bank account, the budget and the photos before anything goes live.',
  },
  {
    title: 'The page goes live',
    body: 'Built with you, hosted by us. Donations are collected here and recorded against the appeal.',
  },
]

export function HomeSteps() {
  return (
    <section id="how" className="wrap py-14 lg:py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
          Simple process. Real checks.
        </h2>
      </div>

      <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
        {steps.map((step, index) => (
          <li key={step.title} className="max-w-sm">
            <span className="font-display text-sm text-muted">0{index + 1}</span>
            <h3 className="mt-3 text-lg font-medium text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
