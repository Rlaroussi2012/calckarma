'use client'

import type { RecentCalculator, SavedScenario } from '@/types'

const RECENT_KEY = 'ck_recent'
const SCENARIOS_KEY = 'ck_scenarios'
const MAX_RECENT = 6

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function safeSet(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage full or unavailable
  }
}

export function addRecentCalculator(slug: string, title: string): void {
  const recent = safeGet<RecentCalculator[]>(RECENT_KEY, [])
  const filtered = recent.filter((r) => r.slug !== slug)
  filtered.unshift({ slug, title, timestamp: Date.now() })
  safeSet(RECENT_KEY, filtered.slice(0, MAX_RECENT))
}

export function getRecentCalculators(): RecentCalculator[] {
  return safeGet<RecentCalculator[]>(RECENT_KEY, [])
}

export function saveScenario(scenario: SavedScenario): void {
  const scenarios = safeGet<SavedScenario[]>(SCENARIOS_KEY, [])
  const filtered = scenarios.filter(
    (s) => !(s.slug === scenario.slug && s.timestamp === scenario.timestamp)
  )
  filtered.unshift(scenario)
  safeSet(SCENARIOS_KEY, filtered.slice(0, 20))
}

export function getSavedScenarios(slug: string): SavedScenario[] {
  return safeGet<SavedScenario[]>(SCENARIOS_KEY, []).filter((s) => s.slug === slug)
}

export function buildShareUrl(slug: string, inputs: Record<string, number | string>): string {
  if (typeof window === 'undefined') return ''
  const params = new URLSearchParams()
  Object.entries(inputs).forEach(([k, v]) => params.set(k, String(v)))
  return `${window.location.origin}/${slug}?${params.toString()}`
}
