import type { Metadata } from 'next'
import Link from 'next/link'
import { SearchBar } from '@/components/search/SearchBar'
import { categories } from '@/data/categories'
import { featuredCalculators, calculators } from '@/data/calculators'
import { buildHomepageMetadata } from '@/lib/seo/metadata'
import { RecentCalculatorStrip } from '@/components/calculator/RecentCalculatorStrip'
import { CalcKarmaIcon } from '@/components/layout/Logo'
import HomepageCalculator from '@/components/calculator/HomepageCalculator'

export const metadata: Metadata = buildHomepageMetadata()

const CATEGORY_COLORS: Record<string, string> = {
  'financial-calculators': 'border-navy-200 hover:border-navy-300 hover:bg-navy-50',
  'salary-calculators':    'border-green-200 hover:border-green-300 hover:bg-green-50',
  'math-calculators':      'border-sky-200   hover:border-sky-300   hover:bg-sky-50',
  'health-calculators':    'border-pink-200  hover:border-pink-300  hover:bg-pink-50',
}

const CATEGORY_ICON_BG: Record<string, string> = {
  'financial-calculators': 'bg-navy-50  text-navy-600',
  'salary-calculators':    'bg-green-50 text-green-700',
  'math-calculators':      'bg-sky-50   text-sky-600',
  'health-calculators':    'bg-pink-50  text-pink-600',
}

export default function HomePage() {
  const featured = featuredCalculators()

  return (
    <main className="page-enter">

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-ink-200 relative overflow-hidden">
        {/* Subtle brand gradient wash */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{ background: 'linear-gradient(135deg, #1e3190 0%, #22c55e 100%)' }}
          aria-hidden
        />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
          {/* Logo mark above headline */}
          <div className="flex justify-center mb-6">
            <CalcKarmaIcon size={56} />
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-[2.6rem] text-ink-900 leading-tight tracking-tight mb-4">
            Free online calculators for{' '}
            <span className="logo-karma">money</span>,{' '}
            <span className="logo-karma">debt</span>,{' '}
            <span className="logo-karma">income</span>, and everyday decisions
          </h1>

          <p className="text-base sm:text-lg text-ink-500 mb-8 max-w-xl mx-auto leading-relaxed">
            Clear results. Plain-English insights. No clutter.
          </p>

 <div className="flex flex-col items-center gap-6">
  <SearchBar />
  <HomepageCalculator />
</div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ── Categories ────────────────────────────────────────────────── */}
        <section className="py-12">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-5">
            Browse by category
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className={`group flex flex-col gap-2.5 rounded-2xl border bg-white px-5 py-5
                            transition-all shadow-card hover:shadow-card-hover
                            ${CATEGORY_COLORS[cat.slug] ?? 'border-ink-200 hover:border-ink-300'}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl
                                 transition-transform group-hover:scale-110
                                 ${CATEGORY_ICON_BG[cat.slug] ?? 'bg-ink-100'}`}>
                  {cat.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-ink-900 group-hover:text-navy-800 transition-colors leading-snug">
                    {cat.title}
                  </p>
                  <p className="text-xs text-ink-500 mt-1 leading-relaxed line-clamp-2">
                    {cat.description.split('.')[0]}.
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Recently used (client, localStorage) ──────────────────────── */}
        <RecentCalculatorStrip />

        {/* ── Featured calculators ──────────────────────────────────────── */}
        <section className="py-8 pb-12">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-5">
            Popular calculators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {featured.map((calc) => (
              <Link
                key={calc.slug}
                href={`/${calc.slug}`}
                className="group flex flex-col gap-1.5 rounded-2xl border border-ink-200 bg-white
                           px-5 py-4 hover:border-green-300 hover:shadow-card-hover transition-all"
              >
                <span className="text-sm font-bold text-ink-900 group-hover:text-navy-800 transition-colors">
                  {calc.title}
                </span>
                <span className="text-xs text-ink-500 leading-relaxed line-clamp-2">
                  {calc.intro}
                </span>
                <span className="mt-1.5 text-xs font-semibold text-green-600 group-hover:text-green-700">
                  Open calculator →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Full calculator index ─────────────────────────────────────── */}
        <section className="py-8 pb-16 border-t border-ink-200">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-5">
            All calculators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
            {calculators.map((calc) => (
              <Link
                key={calc.slug}
                href={`/${calc.slug}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-ink-150
                           bg-white px-4 py-3 text-sm text-ink-700 font-medium
                           hover:border-green-200 hover:text-navy-800 hover:bg-green-50/40
                           transition-all group"
              >
                <span>{calc.title}</span>
                <svg
                  className="w-3.5 h-3.5 text-ink-300 group-hover:text-green-500 shrink-0 transition-colors"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Trust pillars ─────────────────────────────────────────────── */}
        <section className="py-10 border-t border-ink-200 mb-4">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-6">
            Why CalcKarma
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl">
            <TrustPillar
              icon="📐"
              heading="Formula-based math"
              body="Every result uses a stated formula. No black boxes — you can verify any output."
              color="navy"
            />
            <TrustPillar
              icon="📋"
              heading="Transparent assumptions"
              body="We document every assumption on every page and link to primary sources."
              color="green"
            />
            <TrustPillar
              icon="🔒"
              heading="Private by design"
              body="Calculations happen in your browser. We don't store your inputs."
              color="sky"
            />
          </div>
        </section>
      </div>
    </main>
  )
}

function TrustPillar({
  icon, heading, body, color,
}: {
  icon: string; heading: string; body: string; color: 'navy' | 'green' | 'sky'
}) {
  const iconBg = {
    navy:  'bg-navy-50  text-navy-600',
    green: 'bg-green-50 text-green-700',
    sky:   'bg-sky-50   text-sky-600',
  }[color]

  return (
    <div className="flex items-start gap-3">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0 ${iconBg}`}>
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-bold text-ink-900 mb-1">{heading}</h3>
        <p className="text-xs text-ink-500 leading-relaxed">{body}</p>
      </div>
    </div>
  )
}
