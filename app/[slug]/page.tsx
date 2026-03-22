import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Suspense } from 'react'
import { calculators, calculatorBySlug } from '@/data/calculators'
import { categoryBySlug } from '@/data/categories'
import { buildCalculatorMetadata } from '@/lib/seo/metadata'
import {
  calculatorBreadcrumb,
  faqStructuredData,
  webApplicationSchema,
} from '@/lib/seo/structuredData'
import { CalculatorPageClient } from '@/components/calculator/CalculatorPageClient'
import { MethodologyPanel } from '@/components/trust/MethodologyPanel'
import { AdSlot } from '@/components/ads/AdSlot'
import type { Calculator } from '@/types'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return calculators.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const calc = calculatorBySlug(params.slug)
  if (!calc) return {}
  return buildCalculatorMetadata(calc)
}

export default function CalculatorPage({ params }: Props) {
  const calc = calculatorBySlug(params.slug)
  if (!calc) notFound()

  // After notFound(), calc is guaranteed defined — assert it
  return <CalculatorPageContent calc={calc} />
}

function CalculatorPageContent({ calc }: { calc: Calculator }) {
  const category = categoryBySlug(calc.category)
  const breadcrumb = calculatorBreadcrumb(
    calc,
    category?.title ?? 'Calculators',
    calc.category
  )
  const appSchema = webApplicationSchema(calc)
  const faqSchema = calc.faq?.length ? faqStructuredData(calc.faq) : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 page-enter">
        <div className="flex gap-10">

          {/* ── Main column ─────────────────────────────────────────── */}
          <main className="flex-1 min-w-0">

            {/* Breadcrumb */}
            <nav
              className="mb-6 text-xs text-ink-400 flex items-center gap-1.5 flex-wrap"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-ink-600 transition-colors">
                Home
              </Link>
              <span aria-hidden>›</span>
              {category && (
                <>
                  <Link
                    href={`/${category.slug}`}
                    className="hover:text-ink-600 transition-colors"
                  >
                    {category.title}
                  </Link>
                  <span aria-hidden>›</span>
                </>
              )}
              <span className="text-ink-600 truncate">{calc.title}</span>
            </nav>

            {/* H1 + intro */}
            <div className="mb-7">
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink-900 mb-2 leading-tight">
                {calc.h1}
              </h1>
              <p className="text-base text-ink-500 leading-relaxed max-w-2xl">
                {calc.intro}
              </p>
            </div>

            {/* ── Calculator (client) — above the fold ───────────── */}
            <Suspense fallback={<CalculatorSkeleton />}>
              <CalculatorPageClient calc={calc} />
            </Suspense>

            {/* ── Mid-content ad ─────────────────────────────────── */}
            <div className="my-10">
              <AdSlot slot="mid-content" />
            </div>

            {/* ── Methodology / trust section ────────────────────── */}
            <MethodologyPanel calc={calc} className="mb-10" />

            {/* ── FAQ ────────────────────────────────────────────── */}
            {calc.faq && calc.faq.length > 0 && (
              <section className="mb-10" aria-label="Frequently asked questions">
                <h2 className="text-base font-semibold text-ink-900 mb-4">
                  Frequently asked questions
                </h2>
                <div className="space-y-3">
                  {calc.faq.map((item, i) => (
                    <details
                      key={i}
                      className="group rounded-xl border border-ink-200 bg-white overflow-hidden"
                    >
                      <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none select-none">
                        <span className="text-sm font-semibold text-ink-800 pr-4">
                          {item.question}
                        </span>
                        <svg
                          className="w-4 h-4 text-ink-400 shrink-0 transition-transform group-open:rotate-180"
                          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                          aria-hidden
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <div className="px-5 pb-4 border-t border-ink-100 pt-3">
                        <p className="text-sm text-ink-600 leading-relaxed">{item.answer}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Last updated */}
            <p className="text-xs text-ink-400 mb-10">
              Last updated:{' '}
              <time dateTime={calc.lastUpdated}>{calc.lastUpdated}</time>
              {calc.changeNote && calc.changeNote !== 'Initial release' && (
                <> · {calc.changeNote}</>
              )}
            </p>
          </main>

          {/* ── Sidebar (desktop only) ─────────────────────────── */}
          <aside className="hidden xl:block w-[300px] shrink-0" aria-label="Sidebar">
            <div className="sticky top-20 space-y-6">
              <AdSlot slot="sidebar" />
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

function CalculatorSkeleton() {
  return (
    <div
      className="rounded-xl border border-ink-200 bg-white p-5 animate-pulse"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="h-3 bg-ink-200 rounded w-32" />
        <div className="h-3 bg-ink-100 rounded w-24" />
      </div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        {[...Array(4)].map((_, i) => (
          <div key={i}>
            <div className="h-2.5 bg-ink-200 rounded w-20 mb-2" />
            <div className="h-10 bg-ink-100 rounded-lg" />
          </div>
        ))}
      </div>
      <div className="h-11 bg-navy-50 rounded-xl w-32" />
    </div>
  )
}
