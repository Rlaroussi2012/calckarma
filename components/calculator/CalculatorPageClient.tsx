'use client'

import { useEffect, useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import type { Calculator, ScoredRecommendation, ComputeResult } from '@/types'
import { CalculatorForm } from './CalculatorForm'
import { RecommendationBlock } from '@/components/recommendations/RecommendationBlock'
import { getScoredRecommendations } from '@/lib/recommendations/engine'
import { getRecentCalculators } from '@/lib/storage/localStorage'
import { AdSlot } from '@/components/ads/AdSlot'
import { CtaPanel, AffiliateBlock, SponsoredBlock } from '@/components/monetization/CtaPanel'

type Props = { calc: Calculator }

export function CalculatorPageClient({ calc }: Props) {
  const searchParams = useSearchParams()
  const [result, setResult] = useState<ComputeResult | null>(null)
  const [recommendations, setRecommendations] = useState<ScoredRecommendation[]>([])

  // Hydrate URL share params into initial inputs
  const initialInputs = useMemo(() => {
    const obj: Record<string, string> = {}
    calc.inputSchema.forEach((f) => {
      const v = searchParams.get(f.key)
      if (v !== null) obj[f.key] = v
    })
    return Object.keys(obj).length > 0 ? obj : undefined
  }, [searchParams, calc.inputSchema])

  // Scored recommendations — built client-side so localStorage recent is available
  useEffect(() => {
    const recent = getRecentCalculators()
      .map((r) => r.slug)
      .filter((s) => s !== calc.slug)
    setRecommendations(getScoredRecommendations(calc.slug, recent, 6))
  }, [calc.slug])

  return (
    <div className="space-y-6">

      {/* ── Calculator form + inline results ─────────────────── */}
      <CalculatorForm
        calc={calc}
        initialInputs={initialInputs}
        onResult={setResult}
      />

      {/* ── Post-result monetization (only when enabled in registry) ─ */}
      {result && <CtaPanel config={calc.monetization} />}
      {result && <AffiliateBlock config={calc.monetization} />}

      {/* ── Ad below calculator ─────────────────────────────── */}
      <AdSlot slot="below-calc" />

      {/* ── Where to go next — always visible, helps SEO + recirculation */}
      {recommendations.length > 0 && (
        <div className="pt-2">
          <RecommendationBlock
            fromSlug={calc.slug}
            recommendations={recommendations}
          />
        </div>
      )}

      {/* ── Ad after recommendations ─────────────────────────── */}
      {result && <AdSlot slot="after-results" />}

      {/* ── Sponsored block (only if configured in registry) ─── */}
      <SponsoredBlock config={calc.monetization} />
    </div>
  )
}
