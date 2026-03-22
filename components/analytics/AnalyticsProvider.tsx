'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { setProvider, pageview } from '@/lib/analytics'

/**
 * AnalyticsProvider — mounts once in the root layout.
 *
 * 1. Registers your analytics vendor via setProvider()
 * 2. Fires pageview on every route change
 *
 * HOW TO WIRE:
 * Uncomment the provider block that matches your vendor, or add a custom one.
 *
 * Then add <AnalyticsProvider /> to app/layout.tsx inside the <body>.
 */
export function AnalyticsProvider() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // ── Register provider once on mount ───────────────────────────────────────
  useEffect(() => {
    // ── Plausible ──────────────────────────────────────────────────────────
    // const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
    // if (domain) {
    //   setProvider({
    //     track: (event, payload) => {
    //       ;(window as any).plausible?.(event, { props: payload ?? {} })
    //     },
    //   })
    // }

    // ── Google Analytics 4 ────────────────────────────────────────────────
    // const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
    // if (gaMeasurementId) {
    //   setProvider({
    //     track: (event, payload) => {
    //       ;(window as any).gtag?.('event', event, payload ?? {})
    //     },
    //     pageview: (url) => {
    //       ;(window as any).gtag?.('config', gaMeasurementId, { page_path: url })
    //     },
    //   })
    // }

    // ── PostHog ────────────────────────────────────────────────────────────
    // if (process.env.NEXT_PUBLIC_POSTHOG_KEY) {
    //   import('posthog-js').then(({ default: posthog }) => {
    //     posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
    //       api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://app.posthog.com',
    //       capture_pageview: false, // we handle manually below
    //     })
    //     setProvider({
    //       track: (event, payload) => posthog.capture(event, payload),
    //       pageview: (url) => posthog.capture('$pageview', { $current_url: url }),
    //     })
    //   })
    // }
  }, [])

  // ── Fire pageview on every route change ───────────────────────────────────
  useEffect(() => {
    const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '')
    pageview(url)
  }, [pathname, searchParams])

  return null // renders nothing
}
