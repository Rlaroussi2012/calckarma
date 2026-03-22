/**
 * Next.js Instrumentation Hook
 *
 * Runs once when the server starts. Use this to register analytics providers,
 * initialize monitoring, or set up any singleton services.
 *
 * This file is the correct place to call setProvider() for server-side analytics.
 * For client-side analytics, use a 'use client' component in app/layout.tsx.
 *
 * https://nextjs.org/docs/app/building-your-application/optimizing/instrumentation
 */
export async function register() {
  // Server-side instrumentation runs here.
  // Example: initialize error tracking
  // if (process.env.NEXT_RUNTIME === 'nodejs') {
  //   const Sentry = await import('@sentry/nextjs')
  //   Sentry.init({ dsn: process.env.SENTRY_DSN })
  // }
}
