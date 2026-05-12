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
        sans: ['var(--font-syne)', 'sans-serif'],
        mono: ['var(--font-ibm-mono)', 'monospace'],
      },
      colors: {
        paper: '#f5f2ec',
        ink: '#1a1814',
        muted: '#9b9690',
        faint: '#d4cfc8',
      },
      fontSize: {
        // Fluid typographic scale
        'fluid-xl': 'clamp(1.5rem, 4vw, 3.5rem)',
        'fluid-2xl': 'clamp(2rem, 5vw, 5rem)',
        'fluid-3xl': 'clamp(2.5rem, 6vw, 7rem)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      letterSpacing: {
        'tighter-2': '-0.04em',
        'tighter-3': '-0.06em',
      },
      lineHeight: {
        'none-tight': '0.85',
      },
      transitionTimingFunction: {
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
      },
    },
  },
  plugins: [],
}

export default config
