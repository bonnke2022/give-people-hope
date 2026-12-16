import type { ReactNode } from 'react'
import { SoftShapes, type SoftShapesVariant } from './SoftShapes'

type Props = {
  variant: SoftShapesVariant
  monochrome?: boolean
  children: ReactNode
}

/**
 * Decorative-only wrapper. Shapes render after content so they sit above opaque
 * section backgrounds; pointer-events are disabled so controls stay clickable.
 */
export function DecorShell({ variant, monochrome, children }: Props) {
  return (
    <div className="relative">
      {children}
      <SoftShapes variant={variant} monochrome={monochrome} />
    </div>
  )
}
