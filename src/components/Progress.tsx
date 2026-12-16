'use client'

import { motion, useReducedMotion } from 'motion/react'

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
  const reduce = useReducedMotion()
  const color = tone === 'amber' ? 'bg-amber' : 'bg-green'

  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-sand/80"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-label={label}
    >
      {reduce ? (
        <div className={`h-full rounded-full ${color}`} style={{ width: `${clamped}%` }} />
      ) : (
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${clamped}%` }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </div>
  )
}
