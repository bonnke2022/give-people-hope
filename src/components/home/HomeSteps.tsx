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
    <section id="how" className="wrap py-12 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="eyebrow">How it works</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink">
            Nothing is published unchecked.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Verification is the product. The rest is a page that says what it
            means.
          </p>
        </div>

        <ol className="grid gap-6 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-green/20 pt-4">
              <span className="font-display text-sm font-semibold text-green">
                0{index + 1}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
