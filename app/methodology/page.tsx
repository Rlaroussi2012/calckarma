import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Methodology — How CalcKarma Calculators Work',
  description:
    'CalcKarma uses deterministic, formula-based math for all calculators. Learn how we build tools, state assumptions, and source our data.',
  alternates: { canonical: 'https://calckarma.com/methodology' },
}

const sections = [
  {
    heading: 'All calculators use deterministic math',
    body: `Every CalcKarma calculator produces outputs using fixed, formula-based logic applied
to user-provided inputs. There is no randomness, machine learning, or model inference
involved. The same inputs will always produce the same outputs.

This means you can verify our results independently. We display the formula used on
every calculator page so you can check our work.`,
  },
  {
    heading: 'Inputs come entirely from you',
    body: `We do not pull in real-time data, market rates, or external APIs to fill in inputs
automatically. Every number used in a calculation is either entered by you directly
or documented as a stated assumption on the page.

This design choice makes results transparent and auditable, even if it requires more
input from the user.`,
  },
  {
    heading: 'Results are estimates, not guarantees',
    body: `All calculator outputs are estimates. Real-world outcomes depend on factors we cannot
model: changes in interest rates, individual credit profiles, tax situations, employer
policies, market conditions, and more.

We state the assumptions behind every calculator clearly on the page. Assumptions are
documented honestly — not optimistically.`,
  },
  {
    heading: 'We do not provide professional advice',
    body: `CalcKarma calculators are informational tools. They are not a substitute for a
licensed financial advisor, accountant, tax professional, attorney, or healthcare
provider.

For financial, legal, health, or tax decisions with meaningful consequences, we
encourage you to consult a qualified professional.`,
  },
  {
    heading: 'Sources and references',
    body: `Where authoritative sources exist, we link to them: the Consumer Financial Protection
Bureau (CFPB) for mortgage and debt formulas, the Bureau of Labor Statistics (BLS) for
salary data, the CDC for health metrics, and the IRS for tax-related calculations.

We do not cite blogs, forums, or content mills as primary sources.`,
  },
  {
    heading: 'How we review and update calculators',
    body: `Each calculator has a "Last Updated" date visible on the page. We review calculators
when regulatory changes, rate environment shifts, or formula errors require it.

Change notes are recorded in the registry. If you notice a calculation that appears
out of date or incorrect, please contact us.`,
  },
]

export default function MethodologyPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-navy-700 mb-3">
          Methodology
        </p>
        <h1 className="text-3xl font-display font-bold text-ink-900 mb-4 leading-tight">
          How our calculators work
        </h1>
        <p className="text-lg text-ink-600 leading-relaxed">
          CalcKarma is built on transparent, formula-based math. This page explains our
          approach to accuracy, assumptions, and the limits of what our tools can do.
        </p>
      </div>

      <div className="space-y-8">
        {sections.map((s, i) => (
          <section key={i} className="border-l-2 border-green-200 pl-5">
            <h2 className="text-base font-semibold text-ink-900 mb-2">{s.heading}</h2>
            <div className="space-y-3">
              {s.body.split('\n\n').map((para, j) => (
                <p key={j} className="text-sm text-ink-600 leading-relaxed">
                  {para.trim()}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-xl border border-ink-200 bg-ink-50 px-6 py-5">
        <h2 className="text-sm font-semibold text-ink-900 mb-2">See something wrong?</h2>
        <p className="text-sm text-ink-600 leading-relaxed">
          If you believe a formula is incorrect or an assumption is outdated,{' '}
          <a href="/contact" className="text-navy-800 hover:underline font-medium">
            contact us
          </a>
          . We take accuracy reports seriously and review them promptly.
        </p>
      </div>
    </main>
  )
}
