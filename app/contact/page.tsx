import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact CalcKarma',
  description: 'Get in touch with the CalcKarma team. Report a bug, suggest a calculator, or ask a question.',
  alternates: { canonical: 'https://calckarma.com/contact' },
}

export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-navy-700 mb-3">
          Contact
        </p>
        <h1 className="text-3xl font-display font-bold text-ink-900 mb-4 leading-tight">
          Get in touch
        </h1>
        <p className="text-lg text-ink-600 leading-relaxed">
          We're a small team. We read every message.
        </p>
      </div>

      <div className="space-y-6 text-sm text-ink-700">
        <div className="rounded-xl border border-ink-200 bg-white divide-y divide-ink-100 overflow-hidden">
          <ContactRow
            icon="🐛"
            heading="Report a calculation error"
            body="If you believe a formula is wrong or an output looks off, let us know with a description of your inputs and the expected result."
            action="hello@calckarma.com"
            actionLabel="Email us"
          />
          <ContactRow
            icon="💡"
            heading="Suggest a calculator"
            body="Missing a tool you'd use regularly? Tell us the use case and we'll add it to the roadmap."
            action="hello@calckarma.com"
            actionLabel="Email us"
          />
          <ContactRow
            icon="📣"
            heading="Advertising"
            body="For advertising inquiries, please reach out with your campaign details."
            action="ads@calckarma.com"
            actionLabel="Email us"
          />
        </div>

        <p className="text-xs text-ink-400 leading-relaxed">
          We do not offer financial, legal, or tax advice through email or any other channel.
          Please consult a qualified professional for personalized guidance.
        </p>
      </div>
    </main>
  )
}

function ContactRow({
  icon,
  heading,
  body,
  action,
  actionLabel,
}: {
  icon: string
  heading: string
  body: string
  action: string
  actionLabel: string
}) {
  return (
    <div className="px-6 py-5">
      <div className="flex items-start gap-4">
        <span className="text-xl mt-0.5" aria-hidden>{icon}</span>
        <div>
          <h2 className="font-semibold text-ink-900 mb-1">{heading}</h2>
          <p className="text-ink-600 leading-relaxed mb-3">{body}</p>
          <a
            href={`mailto:${action}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-800 hover:text-navy-900 transition-colors"
          >
            {actionLabel}: {action}
          </a>
        </div>
      </div>
    </div>
  )
}
