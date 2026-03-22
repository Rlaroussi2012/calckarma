import type { MetadataRoute } from 'next'
import { calculators } from '@/data/calculators'
import { categories } from '@/data/categories'

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://calckarma.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString()

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE}/methodology`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/disclaimer`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ]

  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${BASE}/${cat.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const calculatorPages: MetadataRoute.Sitemap = calculators.map((calc) => ({
    url: `${BASE}/${calc.slug}`,
    lastModified: calc.lastUpdated,
    changeFrequency: 'monthly',
    // indexPriority field: 1=0.9, 2=0.8 (default), 3=0.7, etc.
    priority: calc.indexPriority
      ? Math.max(0.3, 1.0 - calc.indexPriority * 0.1)
      : 0.7,
  }))

  return [...staticPages, ...categoryPages, ...calculatorPages]
}
