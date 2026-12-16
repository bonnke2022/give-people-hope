import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'

const tiles = [
  {
    src: '/images/market.jpg',
    alt: 'A busy local market',
    label: 'Community',
    note: 'Support that reaches everyday life.',
    className: 'md:col-span-2 md:row-span-2',
    aspect: 'aspect-[4/5] md:aspect-auto md:min-h-[28rem]',
  },
  {
    src: '/images/water.jpg',
    alt: 'Clean water flowing',
    label: 'Clean water',
    note: 'Small gifts, practical change.',
    className: '',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/images/open-books.jpg',
    alt: 'Open books on a table',
    label: 'Learning',
    note: 'Tools for a better start.',
    className: '',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/images/solar-roof.jpg',
    alt: 'Solar panels on a roof',
    label: 'Safe light',
    note: 'Dignity in daily routines.',
    className: '',
    aspect: 'aspect-[4/3] md:aspect-[5/4]',
  },
  {
    src: '/images/stethoscope.jpg',
    alt: 'A stethoscope',
    label: 'Care',
    note: 'Help when it matters most.',
    className: '',
    aspect: 'aspect-[4/3] md:aspect-[5/4]',
  },
]

export function HomeBento() {
  return (
    <section className="border-b border-rule bg-sand/35 overflow-hidden">
      <div className="wrap py-14 lg:py-20">
        <div className="relative">
          <Reveal>
            <p className="eyebrow">Moments of hope</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
              A little warmth goes a long way.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              GivePeopleHope is built for trust first &mdash; and for the human stories behind every gift.
              These are illustrative atmosphere photos, not specific beneficiaries.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-4 md:grid-rows-2">
          {tiles.map((tile, index) => (
            <Reveal key={tile.src} delay={index * 0.04} className={tile.className}>
              <figure className="group relative h-full overflow-hidden rounded-2xl border border-rule bg-paper shadow-[0_1px_2px_rgba(24,33,28,0.04)]">
                <div className={'relative ' + tile.aspect}>
                  <Image
                    src={tile.src}
                    alt={tile.alt}
                    fill
                    sizes={index === 0 ? '(min-width: 1024px) 40vw, 100vw' : '(min-width: 1024px) 20vw, 50vw'}
                    className="object-cover transition duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-sm font-semibold text-white">{tile.label}</p>
                  <p className="mt-1 text-xs text-white/85">{tile.note}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs leading-relaxed text-muted">Illustrative photos (StockSnap/CC0). No specific beneficiaries shown.</p>
          <Link href="/apply" className="text-sm font-medium text-green underline decoration-green/30 underline-offset-4 hover:decoration-green">
            Start a verified fundraiser
          </Link>
        </div>
      </div>
    </section>
  )
}
