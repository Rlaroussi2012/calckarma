import Link from 'next/link'

type Props = {
  size?: 'sm' | 'md' | 'lg'
  /** Show only icon — used in favicon/OG contexts */
  iconOnly?: boolean
  className?: string
}

const sizes = {
  sm: { icon: 28, text: 'text-lg' },
  md: { icon: 36, text: 'text-xl' },
  lg: { icon: 52, text: 'text-3xl' },
}

/**
 * CalcKarma brand mark.
 *
 * Faithfully recreates the uploaded logo:
 *  - Calculator icon: blue-to-navy top half, green bottom half, with +/−/=/✓ symbols
 *  - Green sparkle accent top-right of icon
 *  - "Calc" in deep navy bold
 *  - "Karma" in vivid green bold
 *  - Same rounded-rect icon shape with gradient
 */
export function Logo({ size = 'md', iconOnly = false, className = '' }: Props) {
  const { icon, text } = sizes[size]

  return (
    <Link
      href="/"
      aria-label="CalcKarma — Home"
      className={`inline-flex items-center gap-2.5 group ${className}`}
    >
      <CalcKarmaIcon size={icon} />
      {!iconOnly && (
        <span
          className={`font-display font-extrabold tracking-tight leading-none select-none ${text}`}
          aria-hidden
        >
          <span className="logo-calc">Calc</span>
          <span className="logo-karma">Karma</span>
        </span>
      )}
    </Link>
  )
}

/** Standalone icon — use for favicon, OG image, small contexts */
export function CalcKarmaIcon({ size = 36, className = '' }: { size?: number; className?: string }) {
  const r = size * 0.22 // corner radius proportional to size

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        {/* Top half: sky blue → navy */}
        <linearGradient id="ck-top" x1="0" y1="0" x2="100" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#1e3190" />
        </linearGradient>
        {/* Bottom half: navy → green */}
        <linearGradient id="ck-bot" x1="0" y1="50" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#1e4fc2" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
        {/* Full icon glow */}
        <filter id="ck-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#1e3190" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* ── Rounded rect background ─────────────────────────────── */}
      {/* Top half */}
      <rect x="4" y="4"  width="92" height="46" rx={r} ry={r} fill="url(#ck-top)" />
      {/* Bottom half */}
      <rect x="4" y="50" width="92" height="46" rx={r} ry={r} fill="url(#ck-bot)" />
      {/* Full rounded rect clip to keep corners */}
      <rect x="4" y="4"  width="92" height="92" rx={r} ry={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />

      {/* ── Top row symbols: minus + checkmark ─────────────────── */}
      {/* Minus bar */}
      <rect x="18" y="22" width="22" height="5" rx="2.5" fill="white" opacity="0.95" />
      {/* Checkmark */}
      <polyline
        points="55,19 63,28 78,16"
        stroke="white"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.95"
      />

      {/* ── Divider line ────────────────────────────────────────── */}
      <rect x="4" y="48" width="92" height="4" fill="rgba(255,255,255,0.18)" />

      {/* ── Bottom row: plus + equals ────────────────────────────── */}
      {/* Plus: horizontal */}
      <rect x="14" y="64" width="22" height="5" rx="2.5" fill="white" opacity="0.95" />
      {/* Plus: vertical */}
      <rect x="22" y="56" width="5"  height="22" rx="2.5" fill="white" opacity="0.95" />
      {/* Equals: top bar */}
      <rect x="52" y="61" width="32" height="5" rx="2.5" fill="white" opacity="0.95" />
      {/* Equals: bottom bar */}
      <rect x="52" y="72" width="32" height="5" rx="2.5" fill="white" opacity="0.95" />

      {/* ── Sparkle accent top-right ─────────────────────────────── */}
      <g transform="translate(82, 4)">
        {/* 4-pointed star */}
        <path
          d="M8 0 L9.5 6 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6 Z"
          fill="#22c55e"
          opacity="0.95"
        />
      </g>
      {/* Small sparkle dot */}
      <circle cx="76" cy="3" r="2.5" fill="#22c55e" opacity="0.7" />
    </svg>
  )
}

/** Inline wordmark text only — for footers, dark backgrounds */
export function LogoWordmark({
  className = '',
  size = 'md',
}: {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const textSize = { sm: 'text-base', md: 'text-xl', lg: 'text-3xl' }[size]
  return (
    <span
      className={`font-display font-extrabold tracking-tight leading-none ${textSize} ${className}`}
    >
      <span className="logo-calc">Calc</span>
      <span className="logo-karma">Karma</span>
    </span>
  )
}
