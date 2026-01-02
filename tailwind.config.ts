import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fffef5',
          100: '#fffceb',
          200: '#fff8d1',
          300: '#fff4b7',
          400: '#ffec83',
          500: '#ffe44f',
          600: '#ffd91a',
          700: '#ccae15',
          800: '#998310',
          900: '#66590a',
        },
        luxury: {
          dark: '#0a0a0a',
          darker: '#050505',
          light: '#fafafa',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(255, 212, 26, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(255, 212, 26, 0.8), 0 0 30px rgba(255, 212, 26, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
export default config

