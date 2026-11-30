// Omzetto mark: ring opening into an upward arrow (omzet die stijgt), on a
// forest tile. Master SVG lives in ~/Desktop/WORK/Omzetto/brand/.
export default function Logo({ className = 'h-8 w-8', bare = false }) {
  // bare: just the green ring, no tile (clean navbar look on light backgrounds)
  if (bare) {
    return (
      <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
        <g transform="translate(4,6)">
          <path d="M 32 4 A 28 28 0 1 0 59.5 36" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
          <path d="M 47 10 L 63 4 L 60 21" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <rect x="0" y="0" width="128" height="128" rx="30" fill="#0d1f18" />
      <g transform="translate(30,34)">
        <path
          d="M 30 4 A 26 26 0 1 0 55.5 34"
          fill="none"
          stroke="#35d99a"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M 44 10 L 59 4 L 56.2 20"
          fill="none"
          stroke="#35d99a"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
