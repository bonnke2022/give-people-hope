'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useReducedMotion } from 'motion/react'
import { useState, type CSSProperties } from 'react'
import { Mark } from '@/components/Mark'

const photos = [
  { src: '/images/market.jpg', alt: 'A local market full of everyday life' },
  { src: '/images/water.jpg', alt: 'Clean water flowing into hands' },
  { src: '/images/library.jpg', alt: 'Books and learning materials on shelves' },
  { src: '/images/solar-roof.jpg', alt: 'Solar panels on a roof in daylight' },
  { src: '/images/rural-road.jpg', alt: 'A road through a rural landscape' },
  { src: '/images/open-books.jpg', alt: 'Open books on a table' },
  { src: '/images/stethoscope.jpg', alt: 'A stethoscope representing care' },
  { src: '/images/rocky-hills.jpg', alt: 'Sunlit hills and open landscape' },
]

export function HomeAtmosphere() {
  const reduce = useReducedMotion()
  const [userPaused, setUserPaused] = useState(false)
  const [hoverPaused, setHoverPaused] = useState(false)
  const playState =
    reduce || userPaused || hoverPaused ? 'paused' : 'running'

  return (
    <section className="border-b border-rule bg-paper" aria-labelledby="moments-heading">
      <div className="wrap py-14 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Real life, real hope</p>
            <h2 id="moments-heading" className="mt-3 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
              A circle of everyday hope.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              These illustrative photos are a small reminder of the places and
              moments people make possible. They are not specific beneficiaries.
            </p>
          </div>
          {reduce ? null : (
            <button
              type="button"
              className="btn btn-ghost px-4 py-2 text-sm"
              aria-pressed={userPaused}
              onClick={() => setUserPaused((p) => !p)}
            >
              {userPaused ? 'Play motion' : 'Pause motion'}
            </button>
          )}
        </div>

        <div
          className="relative mx-auto mt-12 aspect-square w-full max-w-[24rem] overflow-hidden [--orbit-radius:5.75rem] min-[360px]:[--orbit-radius:6.5rem] sm:max-w-[32rem] sm:[--orbit-radius:12rem] lg:max-w-[40rem] lg:[--orbit-radius:16rem]"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocusCapture={() => setHoverPaused(true)}
          onBlurCapture={() => setHoverPaused(false)}
          tabIndex={0}
          aria-label="Circular atmosphere photo carousel"
        >
          <div className="absolute inset-4 rounded-full border border-dashed border-rule/70" aria-hidden="true" />

          <div className="orbit-ring absolute inset-0" style={{ animationPlayState: playState }}>
            {photos.map((photo, index) => (
              <div
                key={photo.src}
                className="absolute left-1/2 top-1/2 h-16 w-16 sm:h-24 sm:w-24 lg:h-[7.5rem] lg:w-[7.5rem] [transform:translate(-50%,-50%)_rotate(var(--angle))_translateY(calc(var(--orbit-radius)*-1))_rotate(calc(var(--angle)*-1))]"
                style={{ '--angle': `${index * (360 / photos.length)}deg` } as CSSProperties}
              >
                <div className="orbit-photo relative h-full w-full" style={{ animationPlayState: playState }}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 7.5rem, (min-width: 640px) 6rem, 4rem"
                    className="rounded-full border-4 border-paper object-cover shadow-[0_6px_18px_rgba(24,33,28,0.14)]"
                    priority={index === 0}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="absolute left-1/2 top-1/2 z-10 flex h-[8rem] w-[8rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-rule bg-paper/95 px-5 text-center shadow-[0_8px_24px_rgba(24,33,28,0.06)] sm:h-48 sm:w-48 lg:h-60 lg:w-60">
            <Mark className="h-9 w-9 sm:h-11 sm:w-11" />
            <p className="mt-3 font-display text-lg font-semibold leading-tight text-ink sm:text-2xl">
              Hope moves.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
              One gift at a time.
            </p>
          </div>
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-muted">
          Illustrative atmosphere photos (StockSnap/CC0). They do not depict specific beneficiaries.{' '}
          <Link href="/browse" className="font-medium text-green underline decoration-green/30 underline-offset-2 hover:decoration-green">
            See verified causes
          </Link>
        </p>
      </div>
    </section>
  )
}
