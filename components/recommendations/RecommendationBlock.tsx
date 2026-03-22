'use client'

import Link from 'next/link'
import { analytics } from '@/lib/analytics'
import type { ScoredRecommendation } from '@/types'

type Props = {
  fromSlug: string
  recommendations: ScoredRecommendation[]
  heading?: string
}

// Intent label → visual treatment
const LABEL_STYLES: Record<string, { pill: string; card: string }> = {
  'Next best step':  {
    pill: 'bg-navy-50 text-navy-700 border-navy-200',
    card: 'border-navy-200 bg-navy-50 hover:bg-navy-100 hover:border-navy-300',
  },
  'Compare scenario': {
    pill: 'bg-green-50 text-green-700 border-green-200',
    card: 'border-ink-200 bg-white hover:border-green-200 hover:bg-green-50/50',
  },
  'Related tool': {
    pill: 'bg-ink-100 text-ink-600 border-ink-200',
    card: 'border-ink-200 bg-white hover:border-ink-300 hover:bg-ink-50',
  },
  'Popular next move': {
    pill: 'bg-amber-50 text-amber-700 border-amber-200',
    card: 'border-ink-200 bg-white hover:border-amber-200 hover:bg-amber-50/50',
  },
  'Same category': {
    pill: 'bg-ink-100 text-ink-500 border-ink-200',
    card: 'border-ink-200 bg-white hover:border-ink-200 hover:bg-ink-50',
  },
}

const DEFAULT_STYLE = LABEL_STYLES['Related tool']

export function RecommendationBlock({ fromSlug, recommendations, heading }: Props) {
  if (!recommendations.length) return null

  const primary = recommendations.find((r) => r.label === 'Next best step')
  const rest = recommendations.filter((r) => r !== primary)

  const handleClick = (rec: ScoredRecommendation, position: number) => {
    analytics.recommendationClick(fromSlug, rec.calc.slug, rec.label, position)
  }

  return (
    <section aria-label="Recommended next calculators" className="space-y-3">
      <h2 className="text-[10px] font-bold uppercase tracking-widest text-ink-400">
        {heading ?? 'Where to go next'}
      </h2>

      {/* Primary card — elevated treatment */}
      {primary && (
        <Link
          href={`/${primary.calc.slug}`}
          onClick={() => handleClick(primary, 0)}
          className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-4
                      transition-all group shadow-card hover:shadow-card-hover
                      ${(LABEL_STYLES[primary.label] ?? DEFAULT_STYLE).card}`}
        >
          <div className="min-w-0">
            <span className={`inline-block text-[9px] font-bold uppercase tracking-wider
                             px-2 py-0.5 rounded-full border mb-1.5
                             ${(LABEL_STYLES[primary.label] ?? DEFAULT_STYLE).pill}`}>
              {primary.label}
            </span>
            <p className="text-sm font-bold text-ink-900 group-hover:text-navy-800 truncate transition-colors">
              {primary.calc.title}
            </p>
            <p className="text-xs text-ink-500 mt-0.5 line-clamp-1 leading-relaxed">
              {primary.calc.intro}
            </p>
          </div>
          <svg
            className="w-5 h-5 text-navy-400 shrink-0 group-hover:translate-x-0.5 transition-transform"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}

      {/* Secondary grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {rest.map((rec, i) => {
            const style = LABEL_STYLES[rec.label] ?? DEFAULT_STYLE
            return (
              <Link
                key={rec.calc.slug}
                href={`/${rec.calc.slug}`}
                onClick={() => handleClick(rec, i + (primary ? 1 : 0))}
                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5
                            transition-all group shadow-card hover:shadow-card-hover ${style.card}`}
              >
                <div className="min-w-0">
                  <span className={`inline-block text-[9px] font-bold uppercase tracking-wider
                                   px-2 py-0.5 rounded-full border mb-1
                                   ${style.pill}`}>
                    {rec.label}
                  </span>
                  <p className="text-sm font-semibold text-ink-800 group-hover:text-navy-800 truncate transition-colors">
                    {rec.calc.title}
                  </p>
                </div>
                <svg
                  className="w-4 h-4 text-ink-300 group-hover:text-navy-500 shrink-0 group-hover:translate-x-0.5 transition-all"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            )
          })}
        </div>
      )}
    </section>
  )
}
