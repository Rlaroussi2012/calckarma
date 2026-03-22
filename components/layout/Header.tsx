import Link from 'next/link'
import { Logo } from './Logo'
import { categories } from '@/data/categories'

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-ink-150 shadow-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <Logo size="sm" />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5" aria-label="Category navigation">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium
                           text-ink-600 hover:text-navy-800 hover:bg-navy-50 transition-all"
              >
                <span className="text-base leading-none" aria-hidden>{cat.icon}</span>
                {cat.shortTitle}
              </Link>
            ))}
          </nav>

          {/* Right: methodology link */}
          <div className="hidden md:flex items-center">
            <Link
              href="/methodology"
              className="text-xs font-medium text-ink-400 hover:text-ink-700 transition-colors px-2 py-1"
            >
              How it works
            </Link>
          </div>

          {/* Mobile: scrollable category strip */}
          <div className="md:hidden flex items-center gap-2">
            {categories.slice(0, 2).map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="text-xs font-semibold px-3 py-1.5 rounded-full border border-ink-200
                           text-ink-600 hover:border-green-400 hover:text-green-700 transition-all"
              >
                {cat.icon} {cat.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile second row — all categories */}
      <div className="md:hidden border-t border-ink-100 bg-white/98">
        <div className="max-w-7xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto scrollbar-none">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="whitespace-nowrap text-xs font-semibold px-3 py-1.5 rounded-full
                         border border-ink-200 text-ink-600
                         hover:border-green-400 hover:text-green-700 hover:bg-green-50
                         transition-all shrink-0"
            >
              {cat.icon} {cat.shortTitle}
            </Link>
          ))}
        </div>
      </div>
    </header>
  )
}
