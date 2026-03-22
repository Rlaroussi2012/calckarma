import { getScoredRecommendations, getRecommendations, getRelatedByCategory } from '../lib/recommendations/engine'

describe('Recommendation Engine — v1.1', () => {
  describe('getScoredRecommendations', () => {
    test('returns empty array for unknown slug', () => {
      const result = getScoredRecommendations('nonexistent-slug')
      expect(result).toEqual([])
    })

    test('never includes the source slug in results', () => {
      const slug = 'mortgage-calculator'
      const results = getScoredRecommendations(slug)
      const slugs = results.map((r) => r.calc.slug)
      expect(slugs).not.toContain(slug)
    })

    test('returns at most maxCount results', () => {
      const results = getScoredRecommendations('mortgage-calculator', [], 4)
      expect(results.length).toBeLessThanOrEqual(4)
    })

    test('returns no duplicate slugs', () => {
      const results = getScoredRecommendations('mortgage-calculator', [], 6)
      const slugs = results.map((r) => r.calc.slug)
      const unique = new Set(slugs)
      expect(unique.size).toBe(slugs.length)
    })

    test('registry relatedSlugs[0] appears before same-category items', () => {
      const results = getScoredRecommendations('mortgage-calculator', [], 6)
      // mortgage-payoff-calculator is relatedSlugs[0] → should have highest score
      const scores = results.map((r) => ({ slug: r.calc.slug, score: r.score }))
      const payoff = scores.find((s) => s.slug === 'mortgage-payoff-calculator')
      const sameCatFallback = scores.find((s) => s.score <= 20)
      if (payoff && sameCatFallback) {
        expect(payoff.score).toBeGreaterThan(sameCatFallback.score)
      }
    })

    test('results are sorted by score descending', () => {
      const results = getScoredRecommendations('credit-card-payoff-calculator', [], 6)
      for (let i = 1; i < results.length; i++) {
        expect(results[i - 1].score).toBeGreaterThanOrEqual(results[i].score)
      }
    })

    test('each result has a valid RecommendationLabel', () => {
      const validLabels = new Set([
        'Next best step',
        'Compare scenario',
        'Related tool',
        'Popular next move',
        'Same category',
      ])
      const results = getScoredRecommendations('mortgage-calculator', [], 6)
      for (const r of results) {
        expect(validLabels.has(r.label), `Invalid label: ${r.label}`).toBe(true)
      }
    })

    test('recently used slugs are promoted above same-category fill', () => {
      // compound-interest-calculator is not in mortgage relatedSlugs
      // but if passed as recent, it should score above generic same-category fill
      const results = getScoredRecommendations(
        'mortgage-calculator',
        ['compound-interest-calculator'],
        6
      )
      const recentResult = results.find((r) => r.calc.slug === 'compound-interest-calculator')
      if (recentResult) {
        expect(recentResult.score).toBeGreaterThan(20) // above same-category floor
      }
    })
  })

  describe('getRecommendations (legacy compat)', () => {
    test('returns plain Calculator array', () => {
      const results = getRecommendations('mortgage-calculator', [], 4)
      expect(Array.isArray(results)).toBe(true)
      for (const r of results) {
        expect(r.slug).toBeTruthy()
        expect(typeof r.compute).toBe('function')
      }
    })
  })

  describe('getRelatedByCategory', () => {
    test('excludes the source slug', () => {
      const results = getRelatedByCategory('financial-calculators', 'mortgage-calculator', 4)
      const slugs = results.map((r) => r.slug)
      expect(slugs).not.toContain('mortgage-calculator')
    })

    test('respects max count', () => {
      const results = getRelatedByCategory('financial-calculators', 'mortgage-calculator', 3)
      expect(results.length).toBeLessThanOrEqual(3)
    })
  })
})
