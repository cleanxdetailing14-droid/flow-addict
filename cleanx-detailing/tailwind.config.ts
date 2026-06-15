import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#E8D090',
          400: '#D4B86A',
          500: '#C9A84C',
          600: '#A07830',
          700: '#7A5C20',
          800: '#5C4416',
          900: '#3D2D0D',
        },
        charcoal: {
          50:  '#F8F8F6',
          100: '#F0EFE9',
          200: '#E1DED7',
          300: '#C5C1BA',
          400: '#9E9890',
          500: '#6B6560',
          600: '#44403C',
          700: '#2D2A27',
          800: '#1C1917',
          900: '#111110',
          950: '#0B0B0B',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-jost)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #E8D090 50%, #C9A84C 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0B0B0B 0%, #111110 100%)',
        'hero-radial': 'radial-gradient(ellipse at 65% 50%, #1A1207 0%, #0B0B0B 55%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'counter': 'counter 2s ease-out forwards',
        'shimmer': 'shimmer 2.5s infinite',
        'pulse-gold': 'pulseGold 2s infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201,168,76,0.4)' },
          '50%':       { boxShadow: '0 0 0 12px rgba(201,168,76,0)' },
        },
      },
      boxShadow: {
        'gold-sm':  '0 2px 12px rgba(201,168,76,0.25)',
        'gold-md':  '0 4px 24px rgba(201,168,76,0.35)',
        'gold-lg':  '0 8px 40px rgba(201,168,76,0.45)',
        'premium':  '0 20px 60px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05)',
        'card':     '0 4px 24px rgba(0,0,0,0.06)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.12)',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}

export default config
