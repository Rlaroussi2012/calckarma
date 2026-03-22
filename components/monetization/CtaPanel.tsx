import type { MonetizationConfig } from '@/types'

/**
 * CtaPanel — contextual call-to-action below results.
 *
 * Disabled by default. Enable per-calculator via registry:
 *   monetization: {
 *     showCtaPanel: true,
 *     ctaPanelHeading: 'Ready to apply?',
 *     ctaPanelBody: 'Compare personalized mortgage rates in minutes.',
 *     ctaPanelLinkText: 'Compare rates',
 *     ctaPanelLinkUrl: 'https://...',
 *   }
 *
 * Never renders if showCtaPanel is not explicitly true.
 */
export function CtaPanel({ config }: { config?: MonetizationConfig }) {
  if (!config?.showCtaPanel) return null

  return (
    <div className="rounded-xl border border-green-200 bg-gradient-to-br from-green-50 to-white px-6 py-5">
      <h3 className="text-sm font-semibold text-ink-900 mb-1">
        {config.ctaPanelHeading ?? 'Ready to take action?'}
      </h3>
      {config.ctaPanelBody && (
        <p className="text-sm text-ink-600 mb-4 leading-relaxed">{config.ctaPanelBody}</p>
      )}
      {config.ctaPanelLinkUrl && (
        <a
          href={config.ctaPanelLinkUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-navy-900 transition-colors"
        >
          {config.ctaPanelLinkText ?? 'Learn more'}
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      )}
    </div>
  )
}

/**
 * AffiliateBlock — informational affiliate content.
 * Never renders unless showAffiliateBlock: true in registry.
 */
export function AffiliateBlock({ config }: { config?: MonetizationConfig }) {
  if (!config?.showAffiliateBlock) return null

  return (
    <div className="rounded-xl border border-ink-200 bg-white px-5 py-4">
      <div className="flex items-start gap-3">
        <div className="shrink-0 w-1 h-full rounded-full bg-green-400 self-stretch" aria-hidden />
        <div>
          <h3 className="text-sm font-semibold text-ink-800 mb-1">
            {config.affiliateHeading ?? 'Helpful resource'}
          </h3>
          {config.affiliateBody && (
            <p className="text-sm text-ink-600 leading-relaxed mb-3">{config.affiliateBody}</p>
          )}
          {config.affiliateLinkUrl && (
            <a
              href={config.affiliateLinkUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="text-sm font-medium text-navy-800 hover:underline"
            >
              {config.affiliateLinkText ?? 'Learn more'} ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * SponsoredBlock — disclosed sponsored content slot.
 * Never renders unless showSponsoredBlock: true in registry.
 */
export function SponsoredBlock({ config }: { config?: MonetizationConfig }) {
  if (!config?.showSponsoredBlock) return null

  return (
    <div className="rounded-xl border border-ink-200 bg-ink-50 px-5 py-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-ink-400 border border-ink-300 rounded px-1.5 py-0.5">
          Sponsored
        </span>
      </div>
      {config.sponsoredBody && (
        <p className="text-sm text-ink-600 leading-relaxed">{config.sponsoredBody}</p>
      )}
    </div>
  )
}
