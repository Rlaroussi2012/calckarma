import type { Metadata } from 'next'
import { Suspense } from 'react'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://calckarma.com'),
  title: {
    default: 'CalcKarma — Free Calculators for Money, Debt, Income & Health',
    template: '%s | CalcKarma',
  },
  description:
    'Free online calculators for mortgages, debt payoff, salary, budgeting, compound interest, BMI, and more. Clear results with plain-English insights.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
  robots: { index: true, follow: true },
  openGraph: {
    siteName: 'CalcKarma',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/*
          Plus Jakarta Sans — geometric humanist weight/letterforms
          closely match the CalcKarma logo wordmark style.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/*
          ── AdSense ────────────────────────────────────────────────────────
          Add your script here when ready. Must be async to avoid blocking LCP.

          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
            crossOrigin="anonymous"
          />
        */}
      </head>
      <body className="font-sans min-h-screen flex flex-col bg-ink-50">
        {/*
          AnalyticsProvider is wrapped in Suspense because it uses
          useSearchParams() which requires a Suspense boundary in Next.js 14.
        */}
        <Suspense fallback={null}>
          <AnalyticsProvider />
        </Suspense>

        <Header />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
