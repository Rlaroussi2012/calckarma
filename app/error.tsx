'use client'

import { useEffect } from 'react'
import { CalcKarmaIcon } from '@/components/layout/Logo'

type Props = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => {
    // Log to error tracking service in production
    if (process.env.NODE_ENV !== 'development') {
      console.error('[CalcKarma Error]', error)
    }
  }, [error])

  return (
    <main className="max-w-lg mx-auto px-4 sm:px-6 py-20 text-center page-enter">
      <div className="flex justify-center mb-8 opacity-60">
        <CalcKarmaIcon size={48} />
      </div>

      <h1 className="font-display font-extrabold text-2xl text-ink-900 mb-3">
        Something went wrong
      </h1>
      <p className="text-sm text-ink-500 mb-8 leading-relaxed">
        The calculator encountered an unexpected error. This has been noted.
        {error.digest && (
          <span className="block mt-2 text-xs font-mono text-ink-400">
            Ref: {error.digest}
          </span>
        )}
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={reset}
          className="btn-primary px-8 py-2.5 text-sm"
          type="button"
        >
          Try again
        </button>
        <a
          href="/"
          className="text-sm font-semibold text-navy-700 hover:text-navy-900 border border-navy-200 rounded-xl px-6 py-2.5 hover:bg-navy-50 transition-all"
        >
          Back to home
        </a>
      </div>
    </main>
  )
}
