'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getRecentCalculators } from '@/lib/storage/localStorage'
import type { RecentCalculator } from '@/types'

export function RecentCalculatorStrip() {
  const [recent, setRecent] = useState<RecentCalculator[]>([])

  useEffect(() => {
    setRecent(getRecentCalculators())
  }, [])

  if (!recent.length) return null

  return (
    <section className="py-4 border-t border-ink-200 border-b">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-500 mb-3">
        Recently used
      </h2>
      <div className="flex flex-wrap gap-2">
        {recent.map((r) => (
          <Link
            key={r.slug}
            href={`/${r.slug}`}
            className="flex items-center gap-1.5 text-xs font-medium text-ink-700 border border-ink-200 bg-white rounded-full px-3 py-1.5 hover:border-green-300 hover:text-navy-800 hover:bg-green-50 transition-all"
          >
            <svg className="w-3 h-3 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {r.title}
          </Link>
        ))}
      </div>
    </section>
  )
}
