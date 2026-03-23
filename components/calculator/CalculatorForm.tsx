'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Calculator, ComputeResult, InputField } from '@/types'
import { analytics } from '@/lib/analytics'
import { addRecentCalculator, buildShareUrl, saveScenario } from '@/lib/storage/localStorage'

type Props = {
  calc: Calculator
  initialInputs?: Record<string, number | string>
  onResult?: (result: ComputeResult | null) => void
  compact?: boolean
}

// ─── Format a result value for display ───────────────────────────────────────
export function formatResult(value: number | string, format: string): string {
  const num = Number(value)
  if (isNaN(num) || format === 'text') return String(value)

  switch (format) {
    case 'currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: num % 1 !== 0 && num < 1000 ? 2 : 0,
      }).format(num)
    case 'percentage':
      return `${num.toFixed(1)}%`
    case 'months':
      if (num >= 12) {
        const y = Math.floor(num / 12)
        const m = num % 12
        return m > 0 ? `${y}y ${m}mo` : `${y} year${y !== 1 ? 's' : ''}`
      }
      return `${num} month${num !== 1 ? 's' : ''}`
    case 'years':
      return `${num} year${num !== 1 ? 's' : ''}`
    case 'number':
      return num % 1 !== 0 ? num.toFixed(2) : num.toLocaleString()
    default:
      return String(value)
  }
}

export function CalculatorForm({ calc, initialInputs, onResult }: Props) {
  const defaultInputs = Object.fromEntries(
    calc.inputSchema.map((f) => [f.key, f.defaultValue ?? ''])
  )

  const [inputs, setInputs] = useState<Record<string, number | string>>(
    initialInputs
      ? { ...defaultInputs, ...initialInputs }
      : defaultInputs
  )
  const [result, setResult] = useState<ComputeResult | null>(null)
  const [hasStarted, setHasStarted] = useState(false)
  const [copyLabel, setCopyLabel] = useState('Copy share link')
  const [scenarioSaved, setScenarioSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Track view + add to recents on mount
  useEffect(() => {
    analytics.calculatorView(calc.slug, calc.category)
    addRecentCalculator(calc.slug, calc.title)
  }, [calc.slug, calc.category, calc.title])

  // Auto-compute when initialInputs are from URL share params
  useEffect(() => {
    if (initialInputs && Object.keys(initialInputs).length > 0) {
      runCompute({ ...defaultInputs, ...initialInputs })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const runCompute = useCallback(
    (vals: Record<string, number | string>) => {
      try {
        setError(null)
        const res = calc.compute(vals)
        setResult(res)
        onResult?.(res)
        analytics.calculatorComplete(calc.slug, calc.category)
      } catch {
        setError('Please check your inputs and try again.')
      }
    },
    [calc, onResult]
  )

  const handleChange = useCallback(
    (key: string, value: string) => {
      if (!hasStarted) {
        setHasStarted(true)
        analytics.calculatorStart(calc.slug)
      }
      setInputs((prev) => ({ ...prev, [key]: value }))
      // Clear stale result when inputs change
      if (result) {
        setResult(null)
        onResult?.(null)
      }
    },
    [hasStarted, calc.slug, result, onResult]
  )

  function handleSubmit() {
    runCompute(inputs)
  }

  function handleReset() {
    setInputs(defaultInputs)
    setResult(null)
    onResult?.(null)
    setHasStarted(false)
    setError(null)
  }

  function handleUseExample() {
    setInputs(defaultInputs)
    runCompute(defaultInputs)
    analytics.useExample(calc.slug)
  }

  function handleCopyShareLink() {
    const url = buildShareUrl(calc.slug, inputs)
    if (!url) return
    navigator.clipboard
      .writeText(url)
      .then(() => {
        setCopyLabel('Copied!')
        setTimeout(() => setCopyLabel('Copy share link'), 2500)
        analytics.copyShareLink(calc.slug)
      })
      .catch(() => {
        // Clipboard not available — silent fail
      })
  }

  function handleSaveScenario() {
    if (!result) return
    saveScenario({ slug: calc.slug, inputs, result, timestamp: Date.now() })
    setScenarioSaved(true)
    setTimeout(() => setScenarioSaved(false), 2500)
    analytics.saveScenario(calc.slug)
  }

  const primaryOutput = calc.outputLabels.find((o) => o.primary)
  const secondaryOutputs = calc.outputLabels.filter((o) => !o.primary)

  return (
    <div className="space-y-5">
      {/* ── Input form ───────────────────────────────────────────────── */}
      <div className="rounded-xl border border-ink-200 bg-white overflow-hidden shadow-card">
        <div className="px-5 py-3.5 border-b border-ink-100 flex items-center justify-between">
          <span className="text-sm font-semibold text-ink-700">Your inputs</span>
          <button
            onClick={handleUseExample}
            className="text-xs text-navy-700 hover:text-navy-900 font-medium transition-colors"
            type="button"
          >
            Use example values
          </button>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {calc.inputSchema.map((field) => (
              <InputControl
                key={field.key}
                field={field}
                value={inputs[field.key] ?? ''}
                onChange={(v) => handleChange(field.key, v)}
              />
            ))}
          </div>

          {error && (
            <p className="mt-4 text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
              {error}
            </p>
          )}

          <div className="mt-5 flex items-center gap-3 flex-wrap">
            <button
              onClick={handleSubmit}
              type="button"
              className="btn-primary"
            >
              Calculate
            </button>
            {(result || error) && (
              <button
                onClick={handleReset}
                type="button"
                className="px-4 py-2.5 text-sm font-medium text-ink-500 hover:text-ink-700 border border-ink-200 rounded-xl hover:bg-ink-50 transition-all"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Results panel ────────────────────────────────────────────── */}
      {result && primaryOutput && (
        <div className="rounded-xl border border-green-200 bg-white overflow-hidden shadow-result result-appear">
          {/* Primary result */}
          <div className="relative overflow-hidden px-6 py-6 border-b border-green-100 bg-gradient-to-br from-navy-50 via-white to-green-50">
            <p className="text-xs font-semibold uppercase tracking-widest text-navy-700 mb-2">
              {primaryOutput.label}
            </p>
            <p className="font-display font-bold text-result sm:text-result-lg text-ink-900 tabular-nums">
              {formatResult(result[primaryOutput.key], primaryOutput.format)}
            </p>
          </div>

          {/* Secondary outputs */}
          {secondaryOutputs.length > 0 && (
            <div className="px-6 py-5 border-b border-ink-100">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
                {secondaryOutputs.map((out) =>
                  result[out.key] !== undefined ? (
                    <div key={out.key}>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500 mb-0.5 leading-none">
                        {out.label}
                      </p>
                      <p className="text-base sm:text-lg font-semibold text-ink-800 tabular-nums">
                        {formatResult(result[out.key], out.format)}
                      </p>
                    </div>
                  ) : null
                )}
              </div>
            </div>
          )}

          {/* Insight */}
          {result.insight && (
            <div className="px-6 py-5 border-b border-ink-100 space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-lg mt-0.5 shrink-0" aria-hidden>💡</span>
                <p className="text-sm text-ink-700 leading-relaxed">{result.insight}</p>
              </div>

              {/* Next step CTA */}
              {result.nextStep && result.nextSlug && (
                <a
                  href={`/${result.nextSlug}`}
                  className="flex items-center justify-between gap-3 rounded-lg bg-ink-50 border border-ink-200 px-4 py-3 group hover:border-green-200 hover:bg-green-50 transition-all"
                >
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-400 mb-0.5">
                      Next best step
                    </p>
                    <p className="text-sm font-medium text-ink-800 group-hover:text-navy-900">
                      {result.nextStep}
                    </p>
                  </div>
                  <svg
                    className="w-4 h-4 text-ink-400 group-hover:text-green-600 shrink-0 group-hover:translate-x-0.5 transition-all"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              )}
            </div>
          )}

          {/* Inline disclaimer */}
          <div className="px-6 py-4 border-b border-ink-100 bg-ink-50">
            <p className="text-xs text-ink-500 leading-relaxed">
              <strong className="font-medium text-ink-600">Disclaimer:</strong>{' '}
              These calculations are estimates based on the inputs provided and general
              assumptions. They are for informational purposes only and should not be
              considered financial, legal, or professional advice. Always consult a qualified
              professional before making financial decisions.
            </p>
          </div>

          {/* Action bar */}
          <div className="px-6 py-3.5 flex flex-wrap items-center gap-3">
            <ActionButton onClick={handleCopyShareLink} icon="copy">
              {copyLabel}
            </ActionButton>
            <ActionButton onClick={handleSaveScenario} icon="bookmark">
              {scenarioSaved ? 'Saved!' : 'Save scenario'}
            </ActionButton>
            <ActionButton onClick={handleReset} icon="refresh">
              Run another scenario
            </ActionButton>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function InputControl({
  field,
  value,
  onChange,
}: {
  field: InputField
  value: number | string
  onChange: (v: string) => void
}) {
  const id = `input-${field.key}`

  return (
    <div className={field.optional ? 'opacity-85' : ''}>
      <label htmlFor={id} className="calc-label">
        {field.label}
        {field.optional && (
          <span className="ml-1 text-[10px] text-ink-400 font-normal normal-case tracking-normal">
            optional
          </span>
        )}
      </label>

      {field.type === 'select' ? (
        <select
          id={id}
          value={String(value)}
          onChange={(e) => onChange(e.target.value)}
          className="calc-input appearance-none bg-white pr-8"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239aa0a6' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 10px center',
            backgroundSize: '16px',
          }}
        >
          {field.options?.map((opt) => (
            <option key={String(opt.value)} value={String(opt.value)}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <div className="relative">
          {field.prefix && (
            <span
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-ink-400 font-medium pointer-events-none select-none"
              aria-hidden
            >
              {field.prefix}
            </span>
          )}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            value={String(value)}
            onChange={(e) => onChange(e.target.value)}
            placeholder={field.placeholder}
            min={field.min}
            max={field.max}
            step={field.step ?? 'any'}
            className={`calc-input ${field.prefix ? 'pl-7' : ''} ${field.suffix ? 'pr-10' : ''}`}
          />
          {field.suffix && (
            <span
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-ink-400 font-medium pointer-events-none select-none"
              aria-hidden
            >
              {field.suffix}
            </span>
          )}
        </div>
      )}

      {field.helpText && (
        <p className="mt-1 text-[11px] text-ink-400 leading-snug">{field.helpText}</p>
      )}
    </div>
  )
}

const ICONS = {
  copy: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  ),
  bookmark: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
  ),
  refresh: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  ),
}

function ActionButton({
  onClick,
  icon,
  children,
}: {
  onClick: () => void
  icon: keyof typeof ICONS
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      type="button"
      className="flex items-center gap-1.5 text-xs font-medium text-ink-500 hover:text-ink-800 border border-ink-200 rounded-lg px-3 py-1.5 hover:bg-white hover:border-ink-300 transition-all"
    >
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        {ICONS[icon]}
      </svg>
      {children}
    </button>
  )
}

