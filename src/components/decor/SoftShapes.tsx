import { DecorIcon, type DecorName } from './DecorIcons'

export type SoftShapesVariant =
  | 'home'
  | 'browse'
  | 'apply'
  | 'safety'
  | 'campaign'
  | 'checkout'
  | 'login'
  | 'signup'
  | 'page'
  | 'compact'

type Shape = {
  name: DecorName
  className: string
  color: string
  opacity: number
  rotate: number
}

const palette = {
  green: '#0e5a3a',
  gold: '#d6a23a',
  rose: '#cf7f8f',
  blue: '#5f93a7',
  lilac: '#9279ae',
  clay: '#c9775c',
}

const home: Shape[] = [
  { name: 'heart', className: 'left-0 top-[6%] h-32 w-32 sm:left-[-1.5rem] sm:h-52 sm:w-52 lg:h-64 lg:w-64', color: palette.rose, opacity: 0.5, rotate: -12 },
  { name: 'sparkle', className: 'right-0 top-[2%] h-28 w-28 sm:right-[-1.25rem] sm:h-48 sm:w-48 lg:h-60 lg:w-60', color: palette.gold, opacity: 0.5, rotate: 8 },
  { name: 'sun', className: 'right-[6%] top-[36%] h-24 w-24 sm:h-40 sm:w-40 lg:h-52 lg:w-52', color: palette.clay, opacity: 0.42, rotate: 0 },
  { name: 'leaf', className: 'left-0 bottom-[5%] h-28 w-28 sm:left-[-0.5%] sm:h-44 sm:w-44 lg:h-60 lg:w-60', color: palette.green, opacity: 0.42, rotate: -24 },
  { name: 'flower', className: 'right-[1%] bottom-[0%] h-28 w-28 sm:h-44 sm:w-44 lg:h-56 lg:w-56', color: palette.lilac, opacity: 0.46, rotate: 14 },
  { name: 'star', className: 'left-[30%] top-0 h-24 w-24 sm:top-[-2rem] sm:h-36 sm:w-36 lg:h-48 lg:w-48', color: palette.blue, opacity: 0.42, rotate: 12 },
  { name: 'sparkle', className: 'left-[43%] top-[9%] h-12 w-12 sm:h-16 sm:w-16', color: palette.gold, opacity: 0.24, rotate: -8 },
  { name: 'heart', className: 'right-[33%] top-[26%] h-10 w-10 sm:h-14 sm:w-14', color: palette.rose, opacity: 0.2, rotate: 12 },
]

const browse: Shape[] = [
  { name: 'paw', className: 'left-[-1rem] top-[4%] h-20 w-20 sm:h-32 sm:w-32', color: palette.rose, opacity: 0.36, rotate: -12 },
  { name: 'bird', className: 'right-[0%] top-[9%] h-16 w-16 sm:h-28 sm:w-28', color: palette.blue, opacity: 0.38, rotate: 8 },
  { name: 'leaf', className: 'right-[2%] bottom-[7%] h-20 w-20 sm:h-32 sm:w-32', color: palette.green, opacity: 0.32, rotate: -20 },
  { name: 'sparkle', className: 'left-[3%] bottom-[3%] h-16 w-16 sm:h-24 sm:w-24', color: palette.gold, opacity: 0.34, rotate: 10 },
  { name: 'star', className: 'left-[45%] top-[2%] h-10 w-10 sm:h-14 sm:w-14', color: palette.blue, opacity: 0.18, rotate: 8 },
]

const apply: Shape[] = [
  { name: 'smile', className: 'left-[-1rem] top-[4%] h-20 w-20 sm:h-32 sm:w-32', color: palette.lilac, opacity: 0.36, rotate: -8 },
  { name: 'sprout', className: 'right-[0%] top-[9%] h-16 w-16 sm:h-28 sm:w-28', color: palette.clay, opacity: 0.38, rotate: 10 },
  { name: 'heart', className: 'right-[2%] bottom-[7%] h-20 w-20 sm:h-32 sm:w-32', color: palette.rose, opacity: 0.32, rotate: -18 },
  { name: 'star', className: 'left-[3%] bottom-[3%] h-16 w-16 sm:h-24 sm:w-24', color: palette.gold, opacity: 0.34, rotate: 12 },
  { name: 'sparkle', className: 'right-[42%] top-[2%] h-10 w-10 sm:h-14 sm:w-14', color: palette.lilac, opacity: 0.18, rotate: -8 },
]

const safety: Shape[] = [
  { name: 'shield', className: 'left-[-1rem] top-[4%] h-20 w-20 sm:h-32 sm:w-32', color: palette.green, opacity: 0.36, rotate: -8 },
  { name: 'heart', className: 'right-[0%] top-[9%] h-16 w-16 sm:h-28 sm:w-28', color: palette.rose, opacity: 0.38, rotate: 10 },
  { name: 'star', className: 'right-[2%] bottom-[7%] h-20 w-20 sm:h-32 sm:w-32', color: palette.blue, opacity: 0.32, rotate: 14 },
  { name: 'leaf', className: 'left-[3%] bottom-[3%] h-16 w-16 sm:h-24 sm:w-24', color: palette.clay, opacity: 0.34, rotate: -12 },
  { name: 'shield', className: 'left-[43%] top-[2%] h-10 w-10 sm:h-14 sm:w-14', color: palette.green, opacity: 0.18, rotate: 6 },
]

const campaign: Shape[] = [
  { name: 'paw', className: 'right-[0%] top-[2%] h-14 w-14 sm:h-24 sm:w-24', color: palette.rose, opacity: 0.32, rotate: -10 },
  { name: 'sparkle', className: 'left-[0%] top-[12%] h-14 w-14 sm:h-24 sm:w-24', color: palette.gold, opacity: 0.34, rotate: 8 },
  { name: 'bird', className: 'right-[1%] bottom-[2%] h-16 w-16 sm:h-28 sm:w-28', color: palette.blue, opacity: 0.3, rotate: -8 },
  { name: 'heart', className: 'left-[44%] top-[2%] h-10 w-10 sm:h-14 sm:w-14', color: palette.rose, opacity: 0.18, rotate: -8 },
]

const checkout: Shape[] = [
  { name: 'shield', className: 'right-[0%] top-[2%] h-14 w-14 sm:h-24 sm:w-24', color: palette.green, opacity: 0.32, rotate: -6 },
  { name: 'smile', className: 'left-[0%] top-[12%] h-14 w-14 sm:h-24 sm:w-24', color: palette.lilac, opacity: 0.34, rotate: 8 },
  { name: 'heart', className: 'right-[1%] bottom-[2%] h-16 w-16 sm:h-28 sm:w-28', color: palette.rose, opacity: 0.3, rotate: -12 },
  { name: 'sparkle', className: 'left-[45%] top-[2%] h-10 w-10 sm:h-14 sm:w-14', color: palette.gold, opacity: 0.18, rotate: 8 },
]

const login: Shape[] = [
  { name: 'heart', className: 'left-[-1rem] top-[3%] h-24 w-24 sm:h-32 sm:w-32', color: palette.rose, opacity: 0.24, rotate: -12 },
  { name: 'sparkle', className: 'right-[-0.5rem] top-[2%] h-28 w-28 sm:h-36 sm:w-36', color: palette.gold, opacity: 0.26, rotate: 8 },
  { name: 'star', className: 'left-[38%] top-[3%] h-12 w-12 sm:h-16 sm:w-16', color: palette.blue, opacity: 0.16, rotate: 10 },
  { name: 'bird', className: 'right-[8%] top-[18%] h-16 w-16 sm:h-24 sm:w-24', color: palette.blue, opacity: 0.2, rotate: -8 },
  { name: 'leaf', className: 'left-[2%] top-[45%] h-20 w-20 sm:h-28 sm:w-28', color: palette.green, opacity: 0.2, rotate: -20 },
  { name: 'paw', className: 'right-[1%] top-[52%] h-20 w-20 sm:h-28 sm:w-28', color: palette.rose, opacity: 0.18, rotate: 10 },
  { name: 'flower', className: 'left-[6%] bottom-[5%] h-24 w-24 sm:h-32 sm:w-32', color: palette.lilac, opacity: 0.22, rotate: 14 },
  { name: 'sun', className: 'right-[6%] bottom-[6%] h-20 w-20 sm:h-28 sm:w-28', color: palette.clay, opacity: 0.2, rotate: 0 },
  { name: 'smile', className: 'left-[45%] bottom-[2%] h-12 w-12 sm:h-16 sm:w-16', color: palette.lilac, opacity: 0.14, rotate: -8 },
]

const signup: Shape[] = [
  { name: 'sparkle', className: 'left-[-0.5rem] top-[2%] h-28 w-28 sm:h-36 sm:w-36', color: palette.gold, opacity: 0.26, rotate: -8 },
  { name: 'flower', className: 'right-[-0.5rem] top-[2%] h-28 w-28 sm:h-36 sm:w-36', color: palette.lilac, opacity: 0.24, rotate: 14 },
  { name: 'sun', className: 'left-[35%] top-[4%] h-12 w-12 sm:h-16 sm:w-16', color: palette.clay, opacity: 0.16, rotate: 0 },
  { name: 'sprout', className: 'left-[1%] top-[38%] h-20 w-20 sm:h-28 sm:w-28', color: palette.green, opacity: 0.2, rotate: -14 },
  { name: 'bird', className: 'right-[2%] top-[40%] h-20 w-20 sm:h-28 sm:w-28', color: palette.blue, opacity: 0.2, rotate: 8 },
  { name: 'heart', className: 'left-[5%] bottom-[8%] h-24 w-24 sm:h-32 sm:w-32', color: palette.rose, opacity: 0.22, rotate: -12 },
  { name: 'star', className: 'right-[4%] bottom-[10%] h-24 w-24 sm:h-32 sm:w-32', color: palette.blue, opacity: 0.2, rotate: 12 },
  { name: 'shield', className: 'left-[42%] bottom-[3%] h-12 w-12 sm:h-16 sm:w-16', color: palette.green, opacity: 0.14, rotate: 6 },
  { name: 'paw', className: 'right-[35%] bottom-[1%] h-12 w-12 sm:h-16 sm:w-16', color: palette.rose, opacity: 0.14, rotate: -10 },
]

const shapes: Record<SoftShapesVariant, Shape[]> = {
  home,
  browse,
  apply,
  safety,
  campaign,
  checkout,
  login,
  signup,
  page: browse,
  compact: checkout,
}

type Props = { variant?: SoftShapesVariant; monochrome?: boolean }

export function SoftShapes({ variant = 'home', monochrome = false }: Props) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden [mix-blend-mode:multiply]"
      aria-hidden="true"
    >
      {shapes[variant].map((shape, index) => (
        <div
          key={`${shape.name}-${index}`}
          className={`absolute ${shape.className}`}
          style={{
            color: monochrome ? palette.green : shape.color,
            opacity: shape.opacity,
            transform: `rotate(${shape.rotate}deg)`,
          }}
        >
          <DecorIcon name={shape.name} className="h-full w-full" />
        </div>
      ))}
    </div>
  )
}
