import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neo-bg': '#0d0d16',
        'neo-card': '#1a1a2e',
        'neo-border': '#2d2d4e',
        'neo-cyan': '#00d4ff',
        'neo-purple': '#a855f7',
        'neo-green': '#10b981',
        'neo-red': '#ef4444',
        'neo-yellow': '#f59e0b',
      },
    },
  },
  plugins: [],
}
export default config
