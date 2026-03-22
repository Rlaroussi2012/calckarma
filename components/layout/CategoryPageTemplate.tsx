import Link from 'next/link'
import type { Category } from '@/types'
import { calculatorsByCategory, calculators } from '@/data/calculators'
import { categories } from '@/data/categories'
import { categoryBreadcrumb } from '@/lib/seo/structuredData'

const CROSS_LINKS: Record<string, string[]> = {
  'financial-calculators': ['salary-calculators'],
  'salary-calculators':    ['financial-calculators'],
  'math-calculators':      ['financial-calculators'],
  'health-calculators':    ['financial-calculators'],
}

// Per-category accent used on "Most popular" badge and card hover
const ACCENT: Record<string, { pill: string; cardHover: string; iconBg: string }> = {
  'financial-calculators': {
    pill:      'bg-navy-50 text-navy-700 border-navy-200',
    cardHover: 'hover:border-navy-200 hover:shadow-card-hover',
    iconBg:    'bg-navy-50',
  },
  'salary-calculators': {
    pill:      'bg-green-50 text-green-700 border-green-200',
    cardHover: 'hover:border-green-200 hover:shadow-card-hover',
    iconBg:    'bg-green-50',
  },
  'math-calculators': {
    pill:      'bg-sky-50 text-sky-700 border-sky-200',
    cardHover: 'hover:border-sky-200 hover:shadow-card-hover',
    iconBg:    'bg-sky-50',
  },
  'health-calculators': {
    pill:      'bg-pink-50 text-pink-700 border-pink-200',
    cardHover: 'hover:border-pink-200 hover:shadow-card-hover',
    iconBg:    'bg-pink-50',
  },
}

const DEFAULT_ACCENT = {
  pill:      'bg-ink-100 text-ink-600 border-ink-200',
  cardHover: 'hover:border-ink-300 hover:shadow-card-hover',
  iconBg:    'bg-ink-50',
}

type Props = { cat: Category }

export function CategoryPageTemplate({ cat }: Props) {
  const accent = ACCENT[cat.slug] ?? DEFAULT_ACCENT
  const catCalculators = calculatorsByCategory(cat.slug)
  const relatedCategories = (CROSS_LINKS[cat.slug] ?? [])
    .map((s) => categories.find((c) => c.slug === s))
    .filter((c): c is Category => !!c)

  const breadcrumb = categoryBreadcrumb(cat.title, cat.slug)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 page-enter">

        {/* ── Breadcrumb ───────────────────────────────────────────── */}
        <nav className="mb-6 text-xs text-ink-400 flex items-center gap-1.5 flex-wrap" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-ink-600 transition-colors">Home</Link>
          <span aria-hidden>›</span>
          <span className="text-ink-600">{cat.title}</span>
        </nav>

        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${accent.iconBg}`}>
              {cat.icon}
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink-900">
              {cat.title}
            </h1>
          </div>
          <p className="text-base text-ink-500 leading-relaxed max-w-2xl">
            {cat.description}
          </p>
        </div>

        {/* ── Calculator grid ──────────────────────────────────────── */}
        <section aria-label={`${cat.title} tools`}>
          <h2 className="sr-only">All {cat.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {catCalculators.map((calc, i) => (
              <Link
                key={calc.slug}
                href={`/${calc.slug}`}
                className={`group flex flex-col gap-2.5 rounded-2xl border border-ink-200 bg-white
                            px-5 py-5 transition-all shadow-card ${accent.cardHover}`}
              >
                {i === 0 && (
                  <span className={`self-start text-[9px] font-bold uppercase tracking-wider
                                   px-2 py-0.5 rounded-full border ${accent.pill}`}>
                    Most popular
                  </span>
                )}
                <p className="text-sm font-bold text-ink-900 group-hover:text-navy-800 transition-colors leading-snug">
                  {calc.title}
                </p>
                <p className="text-xs text-ink-500 leading-relaxed line-clamp-2 flex-1">
                  {calc.intro}
                </p>
                <span className="text-xs font-semibold text-green-600 group-hover:text-green-700 transition-colors mt-auto pt-1">
                  Open →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Related categories ───────────────────────────────────── */}
        {relatedCategories.length > 0 && (
          <section className="mt-12 pt-8 border-t border-ink-200">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-4">
              Related categories
            </h2>
            <div className="flex flex-wrap gap-3">
              {relatedCategories.map((rc) => (
                <Link
                  key={rc.slug}
                  href={`/${rc.slug}`}
                  className="flex items-center gap-2 rounded-xl border border-ink-200 bg-white
                             px-4 py-2.5 text-sm font-semibold text-ink-700
                             hover:border-green-200 hover:text-navy-800 hover:bg-green-50/40
                             transition-all shadow-card"
                >
                  <span aria-hidden>{rc.icon}</span>
                  {rc.title}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── Other calculators cross-link ────────────────────────── */}
        <section className="mt-8 pt-8 border-t border-ink-200">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-4">
            Other calculators
          </h2>
          <div className="flex flex-wrap gap-2">
            {calculators
              .filter((c) => c.category !== cat.slug)
              .slice(0, 14)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/${c.slug}`}
                  className="text-xs font-medium text-ink-600 border border-ink-200 rounded-full
                             px-3 py-1.5 bg-white hover:border-green-200 hover:text-navy-800
                             hover:bg-green-50/40 transition-all"
                >
                  {c.title}
                </Link>
              ))}
          </div>
        </section>
      </main>
    </>
  )
}
