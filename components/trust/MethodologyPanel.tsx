import type { Calculator } from '@/types'

type Props = {
  calc: Calculator
  className?: string
}

/**
 * MethodologyPanel — surfaces how a calculator works, its assumptions,
 * sources, and last-updated metadata. Supports optional trustMeta fields.
 *
 * Used below the fold on every calculator page.
 * All sections render conditionally so it degrades cleanly if fields are sparse.
 */
export function MethodologyPanel({ calc, className = '' }: Props) {
  const { trustMeta } = calc

  return (
    <section
      className={`space-y-6 ${className}`}
      aria-label="Methodology and assumptions"
    >
      {/* How it works */}
      <div className="rounded-xl border border-ink-200 bg-ink-50 overflow-hidden">
        <div className="px-5 py-4 border-b border-ink-200 bg-white">
          <h2 className="text-sm font-semibold text-ink-800 flex items-center gap-2">
            <span className="text-base" aria-hidden>📐</span>
            How this calculator works
          </h2>
        </div>
        <div className="px-5 py-4 space-y-4">
          {/* Optional methodology note */}
          {trustMeta?.methodologyNote && (
            <p className="text-sm text-ink-700 leading-relaxed">
              {trustMeta.methodologyNote}
            </p>
          )}

          {/* Formula */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2">
              Formula
            </h3>
            <code className="block text-xs font-mono text-ink-700 bg-white border border-ink-200 rounded-lg px-4 py-3 leading-relaxed whitespace-pre-wrap">
              {calc.formula}
            </code>
          </div>

          {/* Assumptions */}
          {calc.assumptions.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2">
                Assumptions
              </h3>
              <ul className="space-y-1.5">
                {calc.assumptions.map((a, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ink-600">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-ink-300 shrink-0" aria-hidden />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Sources */}
      {calc.sources.length > 0 && (
        <div className="rounded-xl border border-ink-200 bg-white overflow-hidden">
          <div className="px-5 py-4 border-b border-ink-200">
            <h2 className="text-sm font-semibold text-ink-800 flex items-center gap-2">
              <span className="text-base" aria-hidden>📚</span>
              Sources &amp; references
            </h2>
          </div>
          <ul className="divide-y divide-ink-100">
            {calc.sources.map((s, i) => (
              <li key={i} className="px-5 py-3">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-navy-800 hover:text-navy-900 hover:underline transition-colors"
                >
                  {s.label}
                  <span className="ml-1 text-ink-400 text-xs" aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Trust footer — reviewed / last updated */}
      <TrustFooter calc={calc} />
    </section>
  )
}

/** Compact reviewed-by / last-updated strip */
export function TrustFooter({ calc }: { calc: Calculator }) {
  const { trustMeta, lastUpdated, changeNote } = calc
  const reviewer = trustMeta?.reviewedBy ?? 'CalcKarma Editorial Team'

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-500 border-t border-ink-200 pt-4">
      <span className="flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Reviewed by <strong className="font-medium text-ink-700">{reviewer}</strong>
      </span>
      <span className="flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Last updated <time dateTime={lastUpdated}>{lastUpdated}</time>
      </span>
      {changeNote && changeNote !== 'Initial release' && (
        <span className="text-ink-400 italic">{changeNote}</span>
      )}
    </div>
  )
}

/** Inline "how this works" callout — shown near the calculator form */
export function MethodologyCallout({ note }: { note: string }) {
  return (
    <div className="flex items-start gap-3 rounded-lg bg-green-50 border border-green-100 px-4 py-3">
      <svg className="w-4 h-4 text-navy-700 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <p className="text-xs text-navy-900 leading-relaxed">{note}</p>
    </div>
  )
}
