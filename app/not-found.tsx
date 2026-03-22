import type { Metadata } from 'next'
import Link from 'next/link'
import { CalcKarmaIcon } from '@/components/layout/Logo'
import { featuredCalculators } from '@/data/calculators'

export const metadata: Metadata = {
  title: 'Page Not Found — CalcKarma',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  const featured = featuredCalculators().slice(0, 4)

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center page-enter">
      {/* Icon */}
      <div className="flex justify-center mb-8">
        <CalcKarmaIcon size={56} />
      </div>

      {/* Headline */}
      <h1 className="font-display font-extrabold text-4xl text-ink-900 mb-3">
        404
      </h1>
      <p className="text-lg text-ink-600 mb-2 font-semibold">
        That page doesn't exist
      </p>
      <p className="text-sm text-ink-400 mb-10 leading-relaxed">
        The calculator or page you're looking for may have moved or never existed.
      </p>

      {/* Quick links */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
        <Link
          href="/"
          className="btn-primary px-8 py-2.5 text-sm"
        >
          Back to all calculators
        </Link>
        <Link
          href="/financial-calculators"
          className="text-sm font-semibold text-navy-700 hover:text-navy-900 border border-navy-200 rounded-xl px-6 py-2.5 hover:bg-navy-50 transition-all"
        >
          Financial calculators
        </Link>
      </div>

      {/* Popular suggestions */}
      <div className="text-left">
        <p className="text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-4">
          Popular calculators
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {featured.map((calc) => (
            <Link
              key={calc.slug}
              href={`/${calc.slug}`}
              className="flex items-center justify-between gap-2 rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm font-medium text-ink-700 hover:border-green-200 hover:text-navy-800 hover:bg-green-50/40 transition-all group"
            >
              <span>{calc.title}</span>
              <svg
                className="w-3.5 h-3.5 text-ink-300 group-hover:text-green-500 shrink-0 transition-colors"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
