export type DecorName =
  | 'heart'
  | 'sparkle'
  | 'sun'
  | 'leaf'
  | 'flower'
  | 'star'
  | 'paw'
  | 'bird'
  | 'smile'
  | 'shield'
  | 'sprout'

type Props = { name: DecorName; className?: string }

export function DecorIcon({ name, className }: Props) {
  if (name === 'sparkle') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
        <path d="M32 2c2 0 3.8 1.3 4.8 3.3L42 17l11.7 5.2c2 1 3.3 2.8 3.3 4.8s-1.3 3.8-3.3 4.8L42 37l-5.2 11.7c-1 2-2.8 3.3-4.8 3.3s-3.8-1.3-4.8-3.3L22 37l-11.7-5.2C8.3 30.8 7 29 7 27s1.3-3.8 3.3-4.8L22 17l5.2-11.7C28.2 3.3 30 2 32 2Z" />
        <circle cx="52" cy="8" r="3" opacity=".65" />
        <circle cx="10" cy="52" r="2.4" opacity=".5" />
      </svg>
    )
  }

  if (name === 'sun') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
        <circle cx="32" cy="32" r="13" fill="currentColor" stroke="none" opacity=".75" />
        <path d="M32 4v8M32 52v8M4 32h8M52 32h8M12.4 12.4l5.7 5.7M45.9 45.9l5.7 5.7M51.6 12.4l-5.7 5.7M18.1 45.9l-5.7 5.7" />
      </svg>
    )
  }

  if (name === 'leaf') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
        <path d="M56 7C34 6 14 14 10 32c-2 10 5 19 15 19 17 0 28-18 31-44Z" />
        <path d="M12 53c7-13 17-23 32-32" fill="none" stroke="#faf8f4" strokeWidth="2.4" strokeLinecap="round" opacity=".55" />
      </svg>
    )
  }

  if (name === 'flower') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
        <ellipse cx="32" cy="16" rx="8" ry="13" />
        <ellipse cx="32" cy="48" rx="8" ry="13" />
        <ellipse cx="16" cy="32" rx="13" ry="8" />
        <ellipse cx="48" cy="32" rx="13" ry="8" />
        <circle cx="32" cy="32" r="8" fill="#faf8f4" opacity=".75" />
      </svg>
    )
  }

  if (name === 'star') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
        <path d="m32 3 8.2 18.6L60 23.5 45 37l3.6 21L32 47.6 15.4 58 19 37 4 23.5l19.8-1.9L32 3Z" />
      </svg>
    )
  }

  if (name === 'paw') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
        <ellipse cx="17" cy="23" rx="5.5" ry="8" transform="rotate(-20 17 23)" />
        <ellipse cx="29" cy="16" rx="5.5" ry="8" transform="rotate(-7 29 16)" />
        <ellipse cx="43" cy="18" rx="5.5" ry="8" transform="rotate(12 43 18)" />
        <ellipse cx="53" cy="29" rx="5.5" ry="8" transform="rotate(28 53 29)" />
        <path d="M32 31c-8 0-14 6-14 13 0 6 5 10 11 8 2-.6 4-.6 6 0 6 2 11-2 11-8 0-7-6-13-14-13Z" />
      </svg>
    )
  }

  if (name === 'bird') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
        <path d="M10 39c7 14 27 19 41 2-6 2-11 1-15-3 8-3 12-9 13-16-8 6-16 7-23 5-7-2-13 4-16 12Z" />
        <circle cx="43" cy="23" r="2" fill="#faf8f4" />
        <path d="m17 47-5 8 11-5" fill="#faf8f4" opacity=".65" />
      </svg>
    )
  }

  if (name === 'smile') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
        <circle cx="32" cy="32" r="25" opacity=".9" />
        <circle cx="24" cy="27" r="2.8" fill="#faf8f4" />
        <circle cx="40" cy="27" r="2.8" fill="#faf8f4" />
        <path d="M21 38c4 7 18 7 22 0" fill="none" stroke="#faf8f4" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  }

  if (name === 'shield') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
        <path d="M32 4 54 12v18c0 14-10 24-22 30C20 54 10 44 10 30V12L32 4Z" />
        <path d="m23 32 6 6 13-14" fill="none" stroke="#faf8f4" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (name === 'sprout') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
        <path d="M30 58V30" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="21" cy="25" rx="11" ry="6.5" transform="rotate(-30 21 25)" />
        <ellipse cx="43" cy="22" rx="11" ry="6.5" transform="rotate(28 43 22)" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
      <path d="M32 58S5 42 5 24C5 13 12 7 21 7c5 0 9 2.5 11 6 2-3.5 6-6 11-6 9 0 16 6 16 17 0 18-27 34-27 34Z" />
    </svg>
  )
}
