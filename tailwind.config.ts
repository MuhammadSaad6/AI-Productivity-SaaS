import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 24px 60px rgba(15, 23, 42, 0.08)',
        glow: '0 0 0 1px rgba(148, 163, 184, 0.12), 0 20px 65px rgba(15, 23, 42, 0.12)'
      },
      colors: {
        brand: {
          50: '#f5f9ff',
          100: '#e9efff',
          200: '#cdd9ff',
          300: '#a8b8ff',
          400: '#7d86ff',
          500: '#5b5ffd',
          600: '#4747ee',
          700: '#3b3fc5',
          800: '#333a9a',
          900: '#2b2f72'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
