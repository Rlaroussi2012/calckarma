import type { Metadata } from 'next'
import { categoryBySlug } from '@/data/categories'
import { buildCategoryMetadata } from '@/lib/seo/metadata'
import { CategoryPageTemplate } from '@/components/layout/CategoryPageTemplate'

const cat = categoryBySlug('financial-calculators')!

export const metadata: Metadata = buildCategoryMetadata(cat)

export default function FinancialCalculatorsPage() {
  return <CategoryPageTemplate cat={cat} />
}
