/**
 * CalcKarma Analytics Abstraction Layer — v1.1
 *
 * Provider-agnostic. Wire to Plausible, GA4, PostHog, or any vendor
 * by implementing the AnalyticsProvider interface and registering it
 * with `setProvider()` in your app/layout.tsx or instrumentation file.
 *
 * In development: events are logged to console.
 * In production with no provider configured: events are silently dropped.
 */

import type { AnalyticsEvent, AnalyticsPayload } from '@/types'

export type { AnalyticsEvent, AnalyticsPayload }

export interface AnalyticsProvider {
  track(event: AnalyticsEvent, payload?: AnalyticsPayload): void
  pageview?(url: string): void
}

// ─── Internal state ───────────────────────────────────────────────────────────
let _provider: AnalyticsProvider | null = null
const isDev = process.env.NODE_ENV === 'development'

// ─── Registration ─────────────────────────────────────────────────────────────
/**
 * Call this once at app startup to wire in your analytics vendor.
 *
 * Example — Plausible:
 *   setProvider({
 *     track: (event, payload) => plausible(event, { props: payload }),
 *   })
 *
 * Example — GA4:
 *   setProvider({
 *     track: (event, payload) => gtag('event', event, payload),
 *     pageview: (url) => gtag('config', GA_ID, { page_path: url }),
 *   })
 */
export function setProvider(provider: AnalyticsProvider): void {
  _provider = provider
}

// ─── Core track function ──────────────────────────────────────────────────────
export function track(event: AnalyticsEvent, payload?: AnalyticsPayload): void {
  if (isDev) {
    // eslint-disable-next-line no-console
    console.log(`[Analytics] ${event}`, payload ?? {})
  }
  try {
    _provider?.track(event, payload)
  } catch {
    // never throw from analytics
  }
}

export function pageview(url: string): void {
  if (isDev) {
    // eslint-disable-next-line no-console
    console.log(`[Analytics] pageview`, url)
  }
  try {
    _provider?.pageview?.(url)
  } catch {
    // never throw
  }
}

// ─── Typed convenience helpers ────────────────────────────────────────────────
export const analytics = {
  calculatorView: (slug: string, category: string) =>
    track('calculator_view', { slug, category }),

  calculatorStart: (slug: string) =>
    track('calculator_start', { slug }),

  calculatorComplete: (slug: string, category: string) =>
    track('calculator_complete', { slug, category }),

  recommendationClick: (
    fromSlug: string,
    toSlug: string,
    label: string,
    position: number
  ) =>
    track('recommendation_click', {
      slug: fromSlug,
      recommendationSlug: toSlug,
      recommendationLabel: label,
      position,
    }),

  copyShareLink: (slug: string) =>
    track('copy_share_link', { slug }),

  saveScenario: (slug: string) =>
    track('save_scenario', { slug }),

  useExample: (slug: string) =>
    track('use_example', { slug }),

  searchResultClick: (query: string, resultSlug: string, position: number) =>
    track('search_result_click', {
      query,
      recommendationSlug: resultSlug,
      position,
    }),

  categoryPageView: (category: string) =>
    track('category_page_view', { category }),
}
