import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About CalcKarma — Free Calculators for Everyday Decisions',
  description:
    'CalcKarma builds free, accurate calculators for financial, salary, math, and health decisions. Learn what we build and why.',
  alternates: { canonical: 'https://calckarma.com/about' },
}

export default function AboutPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-navy-700 mb-3">
          About
        </p>
        <h1 className="text-3xl font-display font-bold text-ink-900 mb-4 leading-tight">
          Built to help people make better decisions with numbers
        </h1>
        <p className="text-lg text-ink-600 leading-relaxed">
          CalcKarma is a free calculator platform for financial, salary, math, and health
          decisions. We build clean, honest tools that give you clear results — not noise.
        </p>
      </div>

      <div className="prose prose-sm max-w-none space-y-8 text-ink-700">
        <section>
          <h2 className="text-base font-semibold text-ink-900 mb-2">What we build</h2>
          <p className="leading-relaxed">
            We build calculators for high-stakes everyday decisions: mortgage payments, debt
            payoff timelines, salary conversions, savings goals, and more. Every calculator
            follows the same standard — clear inputs, accurate formulas, plain-English
            results, and honest caveats.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-ink-900 mb-2">How we approach accuracy</h2>
          <p className="leading-relaxed">
            Every calculator uses deterministic, formula-based math. Inputs are
            user-provided. Outputs are estimates — not guarantees. We state our assumptions
            clearly on every page. We link to primary sources (CFPB, BLS, CDC, IRS) where
            they exist.
          </p>
          <p className="leading-relaxed mt-3">
            We do not fabricate data, invent credentials, or make specific professional
            recommendations. We build tools, not advice engines.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-ink-900 mb-2">What we are not</h2>
          <p className="leading-relaxed">
            CalcKarma is not a licensed financial advisor, registered investment advisor,
            or legal service. The outputs of our calculators are estimates for informational
            purposes only. For important decisions — mortgages, tax filings, medical
            treatment — always consult a qualified professional.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-ink-900 mb-2">How we make money</h2>
          <p className="leading-relaxed">
            CalcKarma is supported by display advertising. We do not sell user data. We
            do not charge for access. Ads are clearly labeled and placed to avoid
            disrupting calculator use.
          </p>
        </section>
      </div>
    </main>
  )
}
