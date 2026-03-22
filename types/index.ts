// ─── Core domain types ───────────────────────────────────────────────────────

export type Category = {
  slug: string
  title: string
  shortTitle: string
  description: string
  icon: string
  color: string
  metaTitle: string
  metaDescription: string
}

export type InputField = {
  key: string
  label: string
  type: 'number' | 'select' | 'radio'
  placeholder?: string
  defaultValue?: number | string
  min?: number
  max?: number
  step?: number
  prefix?: string
  suffix?: string
  helpText?: string
  optional?: boolean
  options?: { label: string; value: string | number }[]
}

export type OutputLabel = {
  key: string
  label: string
  format: 'currency' | 'percentage' | 'number' | 'years' | 'months' | 'text'
  primary?: boolean
}

export type ComputeResult = {
  [key: string]: number | string
  insight: string
  nextStep: string
  nextSlug: string
}

// ─── Recommendation label types ───────────────────────────────────────────────
export type RecommendationLabel =
  | 'Next best step'
  | 'Compare scenario'
  | 'Related tool'
  | 'Popular next move'
  | 'Same category'

export type ScoredRecommendation = {
  calc: Calculator
  label: RecommendationLabel
  score: number
}

// ─── Programmatic SEO / future variant fields ────────────────────────────────
export type PageVariantType =
  | 'default'
  | 'city'
  | 'role'
  | 'comparison'
  | 'scenario'

export type SEOCluster =
  | 'mortgage'
  | 'debt'
  | 'budget'
  | 'salary'
  | 'investing'
  | 'health'
  | 'math'

export type IntentType =
  | 'research'
  | 'decision'
  | 'comparison'
  | 'conversion'

export type ReviewType = 'financial' | 'health' | 'legal' | 'mathematical'

// ─── Trust / E-E-A-T fields ──────────────────────────────────────────────────
export type TrustMeta = {
  reviewedBy?: string
  reviewType?: ReviewType
  methodologyNote?: string
  sourceLabel?: string
  sourceUrl?: string
}

// ─── Monetization config (disabled by default) ───────────────────────────────
export type MonetizationConfig = {
  showCtaPanel?: boolean
  ctaPanelHeading?: string
  ctaPanelBody?: string
  ctaPanelLinkText?: string
  ctaPanelLinkUrl?: string
  showAffiliateBlock?: boolean
  affiliateHeading?: string
  affiliateBody?: string
  affiliateLinkText?: string
  affiliateLinkUrl?: string
  showSponsoredBlock?: boolean
  sponsoredLabel?: string
  sponsoredBody?: string
}

// ─── Main Calculator type — all new fields optional ──────────────────────────
export type Calculator = {
  slug: string
  category: string
  title: string
  h1: string
  titleTag: string
  metaDescription: string
  intro: string
  keywords: string[]
  inputSchema: InputField[]
  outputLabels: OutputLabel[]
  assumptions: string[]
  formula: string
  sources: { label: string; url: string }[]
  relatedSlugs: string[]
  lastUpdated: string
  changeNote: string
  compute: (inputs: Record<string, number | string>) => ComputeResult
  faq?: { question: string; answer: string }[]
  // v1.1: Programmatic SEO fields (all optional)
  pageVariantType?: PageVariantType
  parentSlug?: string
  geoTargets?: string[]
  roleTargets?: string[]
  comparisonTargets?: string[]
  indexPriority?: number
  seoCluster?: SEOCluster
  intentType?: IntentType
  // v1.1: Trust / E-E-A-T fields (all optional)
  trustMeta?: TrustMeta
  // v1.1: Monetization config (all optional, all off by default)
  monetization?: MonetizationConfig
}

// ─── Storage types ───────────────────────────────────────────────────────────
export type RecentCalculator = {
  slug: string
  title: string
  timestamp: number
}

export type SavedScenario = {
  slug: string
  inputs: Record<string, number | string>
  result: ComputeResult
  timestamp: number
}

// ─── Analytics event types ───────────────────────────────────────────────────
export type AnalyticsEvent =
  | 'calculator_view'
  | 'calculator_start'
  | 'calculator_complete'
  | 'recommendation_click'
  | 'copy_share_link'
  | 'save_scenario'
  | 'use_example'
  | 'search_result_click'
  | 'category_page_view'

export type AnalyticsPayload = {
  slug?: string
  category?: string
  recommendationSlug?: string
  recommendationLabel?: string
  query?: string
  position?: number
  [key: string]: string | number | boolean | undefined
}
