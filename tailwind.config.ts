// tailwind.config.ts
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
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      colors: {
        'bg-void': '#050508',
        'bg-surface': '#0d0d14',
        'bg-elevated': '#13131e',
        'bg-card': '#16161f',
        accent: {
          primary: '#6366f1',
          secondary: '#8b5cf6',
          cyan: '#06b6d4',
          amber: '#f59e0b',
        },
      },
      animation: {
        shimmer: 'shimmer 1.8s infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
