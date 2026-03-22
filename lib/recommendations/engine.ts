import { calculators, featuredCalculators } from '@/data/calculators'
import type { Calculator, ScoredRecommendation, RecommendationLabel } from '@/types'

/**
 * Recommendation engine — v1.1
 *
 * Scoring tiers (higher = shown first):
 *   100  → registry-defined nextSlug (same-intent next step)
 *    80  → registry relatedSlugs[0] (primary adjacent decision)
 *    60  → registry relatedSlugs[1+] (secondary adjacent decisions)
 *    40  → same seoCluster, different category (cross-domain adjacent)
 *    30  → recently used tools from localStorage
 *    20  → same category fill
 *    10  → featured fallback
 *
 * Each result carries a RecommendationLabel for UI display.
 */
export function getScoredRecommendations(
  slug: string,
  recentSlugs: string[] = [],
  maxCount = 6
): ScoredRecommendation[] {
  const current = calculators.find((c) => c.slug === slug)
  if (!current) return []

  const seen = new Set<string>([slug])
  const scored: ScoredRecommendation[] = []

  function add(
    targetSlug: string,
    score: number,
    label: RecommendationLabel
  ) {
    if (seen.has(targetSlug)) return
    const calc = calculators.find((c) => c.slug === targetSlug)
    if (!calc) return
    seen.add(targetSlug)
    scored.push({ calc, label, score })
  }

  // Tier 1 — Next best step (from compute result's nextSlug)
  if (current.relatedSlugs[0]) {
    add(current.relatedSlugs[0], 80, 'Next best step')
  }

  // Tier 2 — Adjacent decisions (relatedSlugs[1+])
  for (let i = 1; i < current.relatedSlugs.length; i++) {
    const label: RecommendationLabel =
      i === 1 ? 'Compare scenario' : 'Related tool'
    add(current.relatedSlugs[i], 60 - i, label)
  }

  // Tier 3 — Same seoCluster across categories
  if (current.seoCluster) {
    for (const c of calculators) {
      if (c.category !== current.category && c.seoCluster === current.seoCluster) {
        add(c.slug, 40, 'Related tool')
      }
    }
  }

  // Tier 4 — Recently used (client-provided)
  for (const rSlug of recentSlugs) {
    add(rSlug, 30, 'Popular next move')
  }

  // Tier 5 — Same category fill
  for (const c of calculators.filter((c) => c.category === current.category)) {
    add(c.slug, 20, 'Same category')
  }

  // Tier 6 — Featured fallback
  for (const c of featuredCalculators()) {
    add(c.slug, 10, 'Popular next move')
  }

  // Sort by score descending, return top N
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxCount)
}

/**
 * Legacy compat: returns plain Calculator array (used by existing server components)
 */
export function getRecommendations(
  slug: string,
  recentSlugs: string[] = [],
  maxCount = 6
): Calculator[] {
  return getScoredRecommendations(slug, recentSlugs, maxCount).map((r) => r.calc)
}

export function getRelatedByCategory(category: string, exclude: string, max = 4): Calculator[] {
  return calculators
    .filter((c) => c.category === category && c.slug !== exclude)
    .slice(0, max)
}
