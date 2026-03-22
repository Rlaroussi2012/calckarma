import type { Calculator } from '@/types'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://calckarma.com'

export function calculatorBreadcrumb(calc: Calculator, categoryTitle: string, categorySlug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: categoryTitle, item: `${SITE_URL}/${categorySlug}` },
      { '@type': 'ListItem', position: 3, name: calc.title, item: `${SITE_URL}/${calc.slug}` },
    ],
  }
}

export function categoryBreadcrumb(categoryTitle: string, categorySlug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: categoryTitle, item: `${SITE_URL}/${categorySlug}` },
    ],
  }
}

export function faqStructuredData(faq: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function webApplicationSchema(calc: Calculator) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calc.title,
    url: `${SITE_URL}/${calc.slug}`,
    description: calc.metaDescription,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  }
}
