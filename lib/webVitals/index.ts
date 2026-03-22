'use client'

export function reportWebVitals(metric: {
  name: string
  value: number
  rating: string
  delta: number
  id: string
}): void {
  // In production, send to your analytics endpoint
  if (process.env.NODE_ENV === 'development') {
    console.log('[Web Vitals]', metric.name, metric.value, metric.rating)
  }
  // Example: send to GA4
  // if (typeof window !== 'undefined' && window.gtag) {
  //   window.gtag('event', metric.name, {
  //     value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
  //     event_category: 'Web Vitals',
  //     event_label: metric.id,
  //     non_interaction: true,
  //   })
  // }
}
