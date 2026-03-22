import type { Metadata } from 'next'
import type { Calculator } from '@/types'
import type { Category } from '@/types'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://calckarma.com'
const SITE_NAME = 'CalcKarma'

export function buildCalculatorMetadata(calc: Calculator): Metadata {
  return {
    title: calc.titleTag,
    description: calc.metaDescription,
    keywords: calc.keywords.join(', '),
    alternates: { canonical: `${SITE_URL}/${calc.slug}` },
    openGraph: {
      title: calc.titleTag,
      description: calc.metaDescription,
      url: `${SITE_URL}/${calc.slug}`,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary',
      title: calc.titleTag,
      description: calc.metaDescription,
    },
  }
}

export function buildCategoryMetadata(cat: Category): Metadata {
  return {
    title: cat.metaTitle,
    description: cat.metaDescription,
    alternates: { canonical: `${SITE_URL}/${cat.slug}` },
    openGraph: {
      title: cat.metaTitle,
      description: cat.metaDescription,
      url: `${SITE_URL}/${cat.slug}`,
      siteName: SITE_NAME,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: cat.metaTitle,
      description: cat.metaDescription,
    },
  }
}

export function buildHomepageMetadata(): Metadata {
  return {
    title: 'CalcKarma — Free Calculators for Money, Debt, Income & Health',
    description:
      'Free online calculators for mortgages, debt payoff, salary, budgeting, compound interest, BMI, and more. Clear results with plain-English insights.',
    alternates: { canonical: SITE_URL },
    openGraph: {
      title: 'CalcKarma — Free Calculators for Money, Debt, Income & Health',
      description:
        'Free online calculators for mortgages, debt payoff, salary, budgeting, compound interest, BMI, and more.',
      url: SITE_URL,
      siteName: SITE_NAME,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: 'CalcKarma — Free Calculators for Money, Debt, Income & Health',
      description: 'Free online calculators for mortgages, debt payoff, salary, budgeting, and more.',
    },
  }
}
