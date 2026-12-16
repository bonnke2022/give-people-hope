import Image from 'next/image'
import Link from 'next/link'

const marks = ['Checked by a person', 'No fee on donations', 'Receipt on every gift']

export function HomeHero() {
  return (
    <section className="wrap grid gap-10 pb-12 pt-10 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-center lg:gap-14 lg:pb-16 lg:pt-16">
      <div>
        <p className="eyebrow">Fundraising, in one place</p>
        <h1 className="mt-3 max-w-2xl font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          A page built to be trusted.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          GivePeopleHope builds, verifies and hosts fundraising pages for real
          causes. Every donation is collected here and tracked to the appeal — and
          we never take a percentage of the gift.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/browse" className="btn btn-primary">
            Browse causes
          </Link>
          <Link href="/apply" className="btn btn-ghost">
            Start a fundraiser
          </Link>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {marks.map((mark) => (
            <li key={mark} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden="true" />
              {mark}
            </li>
          ))}
        </ul>
      </div>

      <figure className="relative overflow-hidden rounded-[2rem] border border-rule bg-paper">
        <Image
          src="/images/hero-sunrise.jpg"
          alt="First light spreading over open ground"
          width={1200}
          height={1400}
          priority
          sizes="(min-width: 1024px) 25rem, 100vw"
          className="h-72 w-full object-cover sm:h-80 lg:h-[27rem]"
        />
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/90 px-3 py-1 text-[0.6875rem] font-medium text-ink backdrop-blur">
          Illustrative photo · StockSnap · CC0
        </figcaption>
      </figure>
    </section>
  )
}
