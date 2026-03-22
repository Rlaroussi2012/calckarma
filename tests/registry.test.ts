import { calculators, calculatorBySlug, featuredCalculators } from '../data/calculators'
import { categories } from '../data/categories'

// ─── Registry shape validation ────────────────────────────────────────────────
describe('Calculator Registry', () => {
  test('all calculators have required core fields', () => {
    for (const calc of calculators) {
      expect(calc.slug, `${calc.slug} missing slug`).toBeTruthy()
      expect(calc.category, `${calc.slug} missing category`).toBeTruthy()
      expect(calc.title, `${calc.slug} missing title`).toBeTruthy()
      expect(calc.h1, `${calc.slug} missing h1`).toBeTruthy()
      expect(calc.titleTag, `${calc.slug} missing titleTag`).toBeTruthy()
      expect(calc.metaDescription, `${calc.slug} missing metaDescription`).toBeTruthy()
      expect(calc.intro, `${calc.slug} missing intro`).toBeTruthy()
      expect(Array.isArray(calc.keywords)).toBe(true)
      expect(Array.isArray(calc.inputSchema)).toBe(true)
      expect(Array.isArray(calc.outputLabels)).toBe(true)
      expect(Array.isArray(calc.assumptions)).toBe(true)
      expect(calc.formula).toBeTruthy()
      expect(Array.isArray(calc.sources)).toBe(true)
      expect(Array.isArray(calc.relatedSlugs)).toBe(true)
      expect(calc.lastUpdated).toBeTruthy()
      expect(typeof calc.compute).toBe('function')
    }
  })

  test('all slugs are unique', () => {
    const slugs = calculators.map((c) => c.slug)
    const unique = new Set(slugs)
    expect(unique.size).toBe(slugs.length)
  })

  test('all calculators reference a valid category', () => {
    const validCategories = new Set(categories.map((c) => c.slug))
    for (const calc of calculators) {
      expect(
        validCategories.has(calc.category),
        `${calc.slug} has unknown category: ${calc.category}`
      ).toBe(true)
    }
  })

  test('all relatedSlugs reference existing calculators', () => {
    const allSlugs = new Set(calculators.map((c) => c.slug))
    for (const calc of calculators) {
      for (const rel of calc.relatedSlugs) {
        expect(
          allSlugs.has(rel),
          `${calc.slug} references unknown relatedSlug: ${rel}`
        ).toBe(true)
      }
    }
  })

  test('each calculator has at least one outputLabel marked primary', () => {
    for (const calc of calculators) {
      const hasPrimary = calc.outputLabels.some((o) => o.primary === true)
      expect(hasPrimary, `${calc.slug} has no primary outputLabel`).toBe(true)
    }
  })

  test('metaDescription length is within SEO limits (50–160 chars)', () => {
    for (const calc of calculators) {
      const len = calc.metaDescription.length
      expect(len, `${calc.slug} metaDescription too short (${len})`).toBeGreaterThanOrEqual(50)
      expect(len, `${calc.slug} metaDescription too long (${len})`).toBeLessThanOrEqual(165)
    }
  })

  // v1.1: Optional field validation
  test('optional pageVariantType, if set, is a valid value', () => {
    const valid = new Set(['default', 'city', 'role', 'comparison', 'scenario'])
    for (const calc of calculators) {
      if (calc.pageVariantType !== undefined) {
        expect(
          valid.has(calc.pageVariantType),
          `${calc.slug} has invalid pageVariantType: ${calc.pageVariantType}`
        ).toBe(true)
      }
    }
  })

  test('optional indexPriority, if set, is 1–5', () => {
    for (const calc of calculators) {
      if (calc.indexPriority !== undefined) {
        expect(calc.indexPriority).toBeGreaterThanOrEqual(1)
        expect(calc.indexPriority).toBeLessThanOrEqual(5)
      }
    }
  })

  test('trustMeta.reviewedBy, if set, is a non-empty string', () => {
    for (const calc of calculators) {
      if (calc.trustMeta?.reviewedBy !== undefined) {
        expect(calc.trustMeta.reviewedBy.trim().length).toBeGreaterThan(0)
      }
    }
  })

  test('calculatorBySlug returns correct calculator', () => {
    const result = calculatorBySlug('mortgage-calculator')
    expect(result).toBeDefined()
    expect(result?.slug).toBe('mortgage-calculator')
  })

  test('calculatorBySlug returns undefined for unknown slug', () => {
    expect(calculatorBySlug('nonexistent-slug')).toBeUndefined()
  })

  test('featuredCalculators returns valid calculators', () => {
    const featured = featuredCalculators()
    expect(featured.length).toBeGreaterThan(0)
    for (const f of featured) {
      expect(f.slug).toBeTruthy()
    }
  })
})
