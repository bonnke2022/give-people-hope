import { Reveal } from '@/components/motion/Reveal'

const points = [
  {
    title: 'Checked by a person',
    body: 'Every page is reviewed before it goes live. No anonymous, unverified appeals.',
  },
  {
    title: 'Nothing taken from the gift',
    body: 'We never skim a percentage off a donation. The amount given is the amount recorded.',
  },
  {
    title: 'Collected here, with a receipt',
    body: 'Donations are made on this platform and tracked to the appeal, in one place.',
  },
]

export function HomeTrust() {
  return (
    <section className="border-b border-rule">
      <div className="wrap py-12 lg:py-16">
        <Reveal>
          <p className="eyebrow">Why people can trust it</p>
        </Reveal>
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-rule bg-rule md:grid-cols-3">
          {points.map((point, index) => (
            <Reveal key={point.title} delay={index * 0.08} className="bg-paper">
              <div className="h-full p-7 lg:p-8">
                <p className="font-display text-xl font-medium leading-snug text-ink">
                  {point.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{point.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
