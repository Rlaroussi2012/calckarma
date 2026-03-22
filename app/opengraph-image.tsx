import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'CalcKarma — Free Calculators for Money, Debt, Income & Health'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #eef1fb 0%, #f0fdf4 100%)',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Background accent circles */}
        <div style={{
          position: 'absolute', top: -120, right: -120,
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(30,49,144,0.08) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', bottom: -80, left: -80,
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)',
        }} />

        {/* Logo row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 40 }}>
          {/* Calculator icon — simplified SVG as img via data URI isn't supported,
              so we recreate with divs */}
          <div style={{
            width: 80, height: 80, borderRadius: 20,
            background: 'linear-gradient(135deg, #38bdf8 0%, #1e3190 50%, #22c55e 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 32px rgba(30,49,144,0.25)',
          }}>
            <span style={{ fontSize: 40, color: 'white' }}>⊞</span>
          </div>

          {/* Wordmark */}
          <div style={{ display: 'flex', alignItems: 'baseline' }}>
            <span style={{
              fontSize: 72, fontWeight: 800, color: '#1e3190', letterSpacing: '-2px',
            }}>
              Calc
            </span>
            <span style={{
              fontSize: 72, fontWeight: 800, color: '#22c55e', letterSpacing: '-2px',
            }}>
              Karma
            </span>
          </div>
        </div>

        {/* Tagline */}
        <p style={{
          fontSize: 28, color: '#4a5056', textAlign: 'center',
          maxWidth: 680, lineHeight: 1.4, margin: '0 0 48px',
          fontWeight: 500,
        }}>
          Free calculators for money, debt, income, health, and everyday decisions
        </p>

        {/* Category pills */}
        <div style={{ display: 'flex', gap: 12 }}>
          {['🏦 Financial', '💼 Salary', '📐 Math', '❤️ Health'].map((cat) => (
            <div
              key={cat}
              style={{
                background: 'white',
                border: '2px solid #e2e5e9',
                borderRadius: 100,
                padding: '10px 22px',
                fontSize: 18,
                fontWeight: 600,
                color: '#333840',
              }}
            >
              {cat}
            </div>
          ))}
        </div>

        {/* URL */}
        <p style={{
          position: 'absolute', bottom: 36,
          fontSize: 18, color: '#9aa0a8', fontWeight: 500,
        }}>
          calckarma.com
        </p>
      </div>
    ),
    { ...size }
  )
}
