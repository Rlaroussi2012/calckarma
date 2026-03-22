# CalcKarma

A premium, SEO-first calculator platform for financial, salary, math, and health decisions.

## Stack

- **Next.js 14** App Router, static generation by default
- **TypeScript** strict mode
- **Tailwind CSS** with custom design tokens
- **Zero heavy dependencies** — no charting library, no UI framework

## Getting started

```bash
cp .env.local.example .env.local
# Edit .env.local — set NEXT_PUBLIC_SITE_URL

npm install
npm run dev       # → http://localhost:3000
npm run build     # production build
npm run start     # serve production build
npm test          # run unit tests
```

## Project structure

```
app/                        Next.js App Router pages
  layout.tsx                Root layout — fonts, Header, Footer
  page.tsx                  Homepage
  [slug]/page.tsx           Calculator page template (static generation)
  [category]/page.tsx       — removed; category pages are static dirs below
  financial-calculators/    Category hub page
  salary-calculators/
  math-calculators/
  health-calculators/
  disclaimer/
  about/
  contact/
  methodology/
  sitemap.ts                Dynamic sitemap (all 21 calculators + categories)
  robots.ts

components/
  calculator/
    CalculatorForm.tsx      Interactive form + results (Client Component)
    CalculatorPageClient.tsx URL-param hydration, recommendations wiring
    RecentCalculatorStrip.tsx localStorage-driven recent tools (Client)
  recommendations/
    RecommendationBlock.tsx Scored recommendations with intent labels
  trust/
    MethodologyPanel.tsx    Formula, assumptions, sources, trust footer
  monetization/
    CtaPanel.tsx            CTA/affiliate/sponsored blocks (all off by default)
  ads/
    AdSlot.tsx              Reserved ad slots with CLS-safe sizing
  search/
    SearchBar.tsx           Client-side fuzzy search
  layout/
    Header.tsx
    Footer.tsx
    CategoryPageTemplate.tsx Shared category page layout

data/
  calculators.ts            Registry of all 21 calculators with compute functions
  categories.ts             4 category definitions

lib/
  analytics/index.ts        Provider-agnostic analytics abstraction
  recommendations/engine.ts Scored recommendation engine with labels
  seo/metadata.ts           Next.js Metadata builders
  seo/structuredData.ts     JSON-LD schema helpers
  storage/localStorage.ts   Recent calculators + saved scenarios
  webVitals/index.ts        Web Vitals logging hook

types/index.ts              All TypeScript types (Calculator, Category, etc.)

tests/
  registry.test.ts          Registry validation
  computeFunctions.test.ts  Unit tests for all 21 compute functions
  recommendations.test.ts   Recommendation engine tests
  analytics.test.ts         Analytics abstraction tests
  metadata.test.ts          SEO metadata generation tests
```

## Adding a new calculator

1. Add an entry to `data/calculators.ts` — copy any existing entry as a template
2. Fill in all required fields: `slug`, `category`, `title`, `h1`, `titleTag`,
   `metaDescription`, `intro`, `keywords`, `inputSchema`, `outputLabels`,
   `assumptions`, `formula`, `sources`, `relatedSlugs`, `lastUpdated`,
   `changeNote`, and `compute()`
3. The `[slug]/page.tsx` template handles everything automatically:
   - SEO metadata + canonical URL
   - JSON-LD structured data (BreadcrumbList, WebApplication, FAQPage)
   - Calculator form with results
   - Methodology panel (formula, assumptions, sources, trust footer)
   - Recommendations
   - Ad slots (below calc, after results, mid-content, sidebar)
   - Inline disclaimer
4. Add the slug to a category's calculator list by setting `category` to an
   existing category slug
5. Run `npm test` to verify the new entry passes registry validation

## Adding analytics

Wire a provider in `app/layout.tsx` (client-only):

```ts
// app/layout.tsx — add inside a 'use client' component or useEffect
import { setProvider } from '@/lib/analytics'

setProvider({
  track: (event, payload) => {
    // Plausible:
    window.plausible?.(event, { props: payload })

    // GA4:
    // window.gtag?.('event', event, payload)

    // PostHog:
    // posthog.capture(event, payload)
  },
})
```

## Adding AdSense

1. Add your script in `app/layout.tsx` (in `<head>`, async):
   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_ID" crossOrigin="anonymous" />
   ```
2. In `components/ads/AdSlot.tsx`, replace the placeholder `<div>` with your
   actual `<ins className="adsbygoogle" ...>` tags for each slot type
3. Ad slots are placed at: below-calc, after-results, mid-content, sidebar, footer

## Enabling contextual CTAs / affiliate blocks

In `data/calculators.ts`, add a `monetization` key to any calculator entry:

```ts
monetization: {
  showCtaPanel: true,
  ctaPanelHeading: 'Ready to compare rates?',
  ctaPanelBody: 'Get personalized mortgage rates in minutes.',
  ctaPanelLinkText: 'Compare rates →',
  ctaPanelLinkUrl: 'https://your-affiliate-link.com',
}
```

All monetization blocks are `false` by default and render nothing unless
explicitly enabled.

## Deploying to Vercel

```bash
# Push to GitHub, then:
# 1. Import at vercel.com/new
# 2. Set environment variable: NEXT_PUBLIC_SITE_URL=https://calckarma.com
# 3. Deploy — Next.js auto-detected, zero config needed
```

## Editing global disclaimer text

| Layer | File | Location |
|---|---|---|
| Inline result | `components/calculator/CalculatorForm.tsx` | `ResultsPanel` — the `bg-ink-50` disclaimer `<p>` |
| Footer | `components/layout/Footer.tsx` | paragraph after `border-t border-ink-800` |
| Full page | `app/disclaimer/page.tsx` | entire page body |

## Running tests

```bash
npm test                    # all tests
npm test -- --coverage      # with coverage report
npm test registry           # registry validation only
npm test compute            # compute function tests only
```
