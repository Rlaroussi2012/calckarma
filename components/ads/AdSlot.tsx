import React from 'react'

type SlotName = 'below-calc' | 'after-results' | 'mid-content' | 'sidebar' | 'footer'

type AdSlotProps = {
  slot: SlotName
  className?: string
}

/**
 * AdSlot — reserves CLS-safe space for ad units.
 *
 * ADDING ADSENSE:
 * 1. Add your async AdSense <script> to app/layout.tsx <head>
 * 2. Replace the inner placeholder <div> with your <ins class="adsbygoogle"> tag
 * 3. Keep the outer wrapper intact — it prevents layout shift
 *
 * Slot placements:
 *   below-calc   → immediately below the calculator form
 *   after-results → after results + recommendations
 *   mid-content  → between methodology and FAQ sections
 *   sidebar      → sticky desktop sidebar (300×600)
 *   footer       → above the global footer
 */
export function AdSlot({ slot, className = '' }: AdSlotProps) {
  const config: Record<SlotName, { width: string; height: string; minH: string }> = {
    'below-calc':    { width: 'w-full max-w-2xl', height: 'h-[90px]',  minH: '90px' },
    'after-results': { width: 'w-full max-w-2xl', height: 'h-[90px]',  minH: '90px' },
    'mid-content':   { width: 'w-full max-w-2xl', height: 'h-[90px]',  minH: '90px' },
    'sidebar':       { width: 'w-[300px]',         height: 'h-[600px]', minH: '600px' },
    'footer':        { width: 'w-full max-w-4xl',  height: 'h-[90px]',  minH: '90px' },
  }

  const { width, height, minH } = config[slot]

  return (
    <div
      className={`${width} ${className} flex flex-col items-center gap-1`}
      style={{ minHeight: minH }}
      aria-label="Advertisement"
    >
      <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-ink-400">
        Advertisement
      </span>
      {/*
        Replace this div with your actual ad tag once AdSense is configured.
        Example:
          <ins
            className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
            data-ad-slot="XXXXXXXXXX"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
      */}
      <div
        className={`${width} ${height} bg-navy-50 border border-navy-100 rounded-xl
                   flex items-center justify-center`}
        data-ad-slot={slot}
      >
        <span className="text-xs text-ink-300 select-none font-medium">Ad</span>
      </div>
    </div>
  )
}
