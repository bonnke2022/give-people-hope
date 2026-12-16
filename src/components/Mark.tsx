export function Mark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      role="img"
      aria-label="Give People Hope"
      className={className}
    >
      <rect width="40" height="40" rx="11" fill="#0e5a3a" />
      <path d="M12 23.4a8 8 0 0 1 16 0Z" fill="#f0b24c" />
      <path
        d="M8.5 23.4h23"
        stroke="#fbf7f0"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M20 8.5v3.8M12.6 12.2l2.5 2.5M27.4 12.2l-2.5 2.5"
        stroke="#fbf7f0"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
