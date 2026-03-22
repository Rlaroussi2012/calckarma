import { track, setProvider, analytics } from '../lib/analytics'
import type { AnalyticsProvider, AnalyticsEvent, AnalyticsPayload } from '../lib/analytics'

describe('Analytics Abstraction Layer', () => {
  let capturedEvents: { event: AnalyticsEvent; payload?: AnalyticsPayload }[] = []

  const mockProvider: AnalyticsProvider = {
    track: (event, payload) => {
      capturedEvents.push({ event, payload })
    },
  }

  beforeEach(() => {
    capturedEvents = []
  })

  test('track() does not throw when no provider is registered', () => {
    expect(() => track('calculator_view', { slug: 'test' })).not.toThrow()
  })

  test('track() calls registered provider', () => {
    setProvider(mockProvider)
    track('calculator_view', { slug: 'mortgage-calculator', category: 'financial-calculators' })
    expect(capturedEvents).toHaveLength(1)
    expect(capturedEvents[0].event).toBe('calculator_view')
    expect(capturedEvents[0].payload?.slug).toBe('mortgage-calculator')
  })

  test('track() does not throw if provider throws', () => {
    setProvider({
      track: () => { throw new Error('provider error') },
    })
    expect(() => track('calculator_start', { slug: 'test' })).not.toThrow()
    // reset to mock
    setProvider(mockProvider)
  })

  describe('analytics convenience helpers', () => {
    beforeEach(() => {
      setProvider(mockProvider)
      capturedEvents = []
    })

    test('calculatorView fires correct event', () => {
      analytics.calculatorView('mortgage-calculator', 'financial-calculators')
      expect(capturedEvents[0].event).toBe('calculator_view')
      expect(capturedEvents[0].payload?.slug).toBe('mortgage-calculator')
      expect(capturedEvents[0].payload?.category).toBe('financial-calculators')
    })

    test('calculatorStart fires correct event', () => {
      analytics.calculatorStart('bmi-calculator')
      expect(capturedEvents[0].event).toBe('calculator_start')
      expect(capturedEvents[0].payload?.slug).toBe('bmi-calculator')
    })

    test('calculatorComplete fires correct event', () => {
      analytics.calculatorComplete('raise-calculator', 'salary-calculators')
      expect(capturedEvents[0].event).toBe('calculator_complete')
    })

    test('recommendationClick includes position and label', () => {
      analytics.recommendationClick(
        'mortgage-calculator',
        'mortgage-payoff-calculator',
        'Next best step',
        0
      )
      expect(capturedEvents[0].event).toBe('recommendation_click')
      expect(capturedEvents[0].payload?.recommendationSlug).toBe('mortgage-payoff-calculator')
      expect(capturedEvents[0].payload?.recommendationLabel).toBe('Next best step')
      expect(capturedEvents[0].payload?.position).toBe(0)
    })

    test('searchResultClick includes query and position', () => {
      analytics.searchResultClick('mortgage', 'mortgage-calculator', 0)
      expect(capturedEvents[0].event).toBe('search_result_click')
      expect(capturedEvents[0].payload?.query).toBe('mortgage')
      expect(capturedEvents[0].payload?.position).toBe(0)
    })
  })
})
