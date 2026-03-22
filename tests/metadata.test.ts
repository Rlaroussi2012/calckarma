import { buildCalculatorMetadata, buildCategoryMetadata, buildHomepageMetadata } from '../lib/seo/metadata'
import { calculatorBySlug } from '../data/calculators'
import { categoryBySlug } from '../data/categories'

describe('SEO Metadata Generation', () => {
  describe('buildCalculatorMetadata', () => {
    test('returns title and description', () => {
      const calc = calculatorBySlug('mortgage-calculator')!
      const meta = buildCalculatorMetadata(calc)
      expect(meta.title).toBeTruthy()
      expect(meta.description).toBeTruthy()
    })

    test('title tag matches registry titleTag', () => {
      const calc = calculatorBySlug('raise-calculator')!
      const meta = buildCalculatorMetadata(calc)
      expect(meta.title).toBe(calc.titleTag)
    })

    test('canonical URL contains the slug', () => {
      const calc = calculatorBySlug('bmi-calculator')!
      const meta = buildCalculatorMetadata(calc)
      const canonical = (meta.alternates as { canonical?: string })?.canonical
      expect(canonical).toContain('bmi-calculator')
    })

    test('openGraph title matches meta title', () => {
      const calc = calculatorBySlug('compound-interest-calculator')!
      const meta = buildCalculatorMetadata(calc)
      const og = meta.openGraph as { title?: string }
      expect(og?.title).toBe(calc.titleTag)
    })
  })

  describe('buildCategoryMetadata', () => {
    test('returns title and description for each category', () => {
      const cats = ['financial-calculators', 'salary-calculators', 'math-calculators', 'health-calculators']
      for (const slug of cats) {
        const cat = categoryBySlug(slug)!
        const meta = buildCategoryMetadata(cat)
        expect(meta.title).toBeTruthy()
        expect(meta.description).toBeTruthy()
      }
    })
  })

  describe('buildHomepageMetadata', () => {
    test('returns non-empty title and description', () => {
      const meta = buildHomepageMetadata()
      expect(meta.title).toBeTruthy()
      expect(meta.description).toBeTruthy()
    })

    test('homepage title contains CalcKarma', () => {
      const meta = buildHomepageMetadata()
      expect(String(meta.title)).toContain('CalcKarma')
    })
  })
})
