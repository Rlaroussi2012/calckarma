'use client'

import { useState, useCallback } from 'react'
import type { Calculator, ComputeResult } from '@/types'
import { CalculatorForm } from './CalculatorForm'
import { analytics } from '@/lib/analytics'

const QUESTIONS: Record<string, string> = {
  'mortgage-calculator':           'What will my monthly mortgage payment be?',
  'credit-card-payoff-calculator': 'When will I pay off my credit card?',
  'raise-calculator':              'How much is my raise worth?',
  'compound-interest-calculator':  'How much will my savings grow?',
  'bmi-calculator':                'What is my BMI?',
}

type Props = { calculators: Calculator[] }

export function HomepageCalculator({ calculators }: Props) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [, setResult] = useState<ComputeResult | null>(null)

  const active = calculators[activeIndex]
  const question = QUESTIONS[active.slug] ?? active.h1

  const handleTabChange = useCallback((i: number) => {
    setActiveIndex(i)
    setResult(null)
    analytics.calculatorView(calculators[i].slug, calculators[i].category)
  }, [calculators])

  const handleResult = useCallback((r: ComputeResult | null) => {
    setResult(r)
  }, [])

  return (
    <div className="w-full max-w-[720px] mx-auto">
      <div className="flex gap-2 flex-wrap justify-center mb-6" role="tablist">
        {calculators.map((calc, i) => (
          <button
            key={calc.slug}
            role="tab"
            aria-selected={i === activeIndex}
            onClick={() => handleTabChange(i)}
            type="button"
            className={[
              'px-4 py-1.5 rounded-full text-[13px] font-medium border transition-all duration-150',
              i === activeIndex
                ? 'bg-[#0f1117] text-white border-[#0f1117]'
                : 'bg-white text-[#6b7280] border-[#e2e6ea] hover:border-[#c4cad4] hover:text-[#0f1117]',
            ].join(' ')}
          >
            {calc.title.replace(' Calculator', '')}
          </button>
        ))}
      </div>

      <h1 className="text-[2rem] sm:text-[2.5rem] font-bold text-[#0f1117] tracking-tight leading-[1.15] mb-8 text-center">
        {question}
      </h1>

      <div key={active.slug} className="bg-white rounded-2xl border border-[#e2e6ea] shadow-[0_2px_16px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="px-8 sm:px-10 py-8 sm:py-10">
          <CalculatorForm calc={active} onResult={handleResult} compact />
        </div>
        <div className="px-8 sm:px-10 py-4 border-t border-[#f0f2f5] flex items-center justify-between">
          <span className="text-[13px] text-[#8a919e]">Results are estimates · not financial advice</span>
          <a href={`/${active.slug}`} className="text-[13px] font-semibold text-[#1a2b6d] hover:text-[#15235a] transition-colors">
            Full calculator with methodology →
          </a>
        </div>
      </div>
    </div>
  )
}
