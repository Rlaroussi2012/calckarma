import Link from 'next/link'
import { CalcKarmaIcon, LogoWordmark } from './Logo'
import { categories } from '@/data/categories'
import { calculators } from '@/data/calculators'

const FEATURED_SLUGS = [
  'mortgage-calculator',
  'credit-card-payoff-calculator',
  'salary-to-hourly-calculator',
  'bmi-calculator',
  'compound-interest-calculator',
  'percentage-calculator',
]

export function Footer() {
  const featured = FEATURED_SLUGS
    .map((s) => calculators.find((c) => c.slug === s))
    .filter(Boolean) as typeof calculators

  return (
    <footer className="bg-ink-950 text-ink-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group" aria-label="CalcKarma">
              <CalcKarmaIcon size={34} />
              <LogoWordmark
                size="md"
                className="[&_.logo-calc]:text-white [&_.logo-karma]:text-green-400"
              />
            </Link>
            <p className="text-xs leading-relaxed text-ink-500 max-w-[200px]">
              Free calculators for money, debt, income, health, and everyday decisions.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-ink-500 mb-3">
              Categories
            </h3>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="text-sm text-ink-400 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span aria-hidden className="text-xs">{cat.icon}</span>
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-ink-500 mb-3">
              Popular Tools
            </h3>
            <ul className="space-y-2.5">
              {featured.map((calc) => (
                <li key={calc.slug}>
                  <Link
                    href={`/${calc.slug}`}
                    className="text-sm text-ink-400 hover:text-white transition-colors"
                  >
                    {calc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-ink-500 mb-3">
              Company
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/about',       label: 'About' },
                { href: '/methodology', label: 'Methodology' },
                { href: '/contact',     label: 'Contact' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-ink-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-ink-500 mb-3">
              Legal
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/disclaimer" className="text-sm text-ink-400 hover:text-white transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider + disclaimer */}
        <div className="border-t border-ink-800 pt-8 space-y-3">
          <p className="text-xs text-ink-600 leading-relaxed max-w-3xl">
            CalcKarma provides general calculation tools and informational resources only.
            We do not provide financial, legal, or tax advice. All results are estimates
            and may not reflect actual outcomes. Use of this site is at your own discretion.{' '}
            <Link href="/disclaimer" className="text-ink-400 underline hover:text-white transition-colors">
              Full Disclaimer
            </Link>
          </p>
          <p className="text-xs text-ink-700">
            © {new Date().getFullYear()} CalcKarma. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
