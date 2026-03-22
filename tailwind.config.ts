import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      colors: {
        // ── Brand Navy (matches "Calc" in wordmark + icon top-left) ──────────
        navy: {
          50:  '#eef1fb',
          100: '#d5daf5',
          200: '#aab5eb',
          300: '#7f8fdc',
          400: '#5469cc',
          500: '#3450be',
          600: '#2840a8',
          700: '#1e3190',
          800: '#172776',
          900: '#111d5a',
          950: '#0b1240',
        },
        // ── Brand Green (matches "Karma" in wordmark + icon bottom-right) ────
        green: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        // ── Icon blue (left side of calculator icon) ─────────────────────────
        sky: {
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        },
        // ── Neutral ink scale ─────────────────────────────────────────────────
        ink: {
          50:  '#f8f9fa',
          100: '#f1f3f4',
          150: '#eaecee',
          200: '#e2e5e9',
          300: '#d0d4da',
          400: '#9aa0a8',
          500: '#6e757d',
          600: '#4a5056',
          700: '#333840',
          800: '#22262c',
          900: '#161a1f',
          950: '#0d0f12',
        },
      },
      // ── Gradient stops matching the logo icon ─────────────────────────────
      backgroundImage: {
        'brand-gradient':   'linear-gradient(135deg, #0ea5e9 0%, #1e3190 40%, #16a34a 100%)',
        'icon-gradient':    'linear-gradient(135deg, #38bdf8 0%, #1e3190 50%, #22c55e 100%)',
        'hero-gradient':    'linear-gradient(160deg, #eef1fb 0%, #f0fdf4 100%)',
        'result-gradient':  'linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl':  '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        'card':       '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 16px rgba(30,49,144,0.10), 0 2px 4px rgba(0,0,0,0.04)',
        'result':     '0 0 0 3px rgba(22,163,74,0.14)',
        'nav':        '0 1px 0 rgba(0,0,0,0.06)',
      },
      fontSize: {
        'result':    ['2.75rem', { lineHeight: '1.1', fontWeight: '700' }],
        'result-lg': ['3.5rem',  { lineHeight: '1',   fontWeight: '700' }],
      },
    },
  },
  plugins: [],
}

export default config
