/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        headline: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-down': 'fadeInDown 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards',
      },
      keyframes: {
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      colors: {
        surface: {
          DEFAULT: '#fbf8ff',
          'container-low': '#f5f2fa',
          container: '#efedf4',
          'container-high': '#e9e7ef',
          'container-highest': '#e4e1e9',
          'container-lowest': '#ffffff',
        },
        primary: {
          DEFAULT: '#142175',
          container: '#2e3a8c',
          fixed: '#dfe0ff',
          'fixed-dim': '#bcc3ff',
        },
        'on-primary': {
          DEFAULT: '#ffffff',
          container: '#9ea9ff',
        },
        secondary: {
          DEFAULT: '#b7004d',
          container: '#de2264',
          fixed: '#ffd9de',
          'fixed-dim': '#ffb2bf',
        },
        'on-secondary': {
          DEFAULT: '#ffffff',
        },
        tertiary: {
          DEFAULT: '#002d53',
          container: '#004478',
          fixed: '#d2e4ff',
          'fixed-dim': '#a1c9ff',
        },
        'on-surface': {
          DEFAULT: '#1b1b21',
          variant: '#454651',
        },
        outline: {
          DEFAULT: '#767682',
          variant: '#c6c5d3',
        }
      }
    },
  },
  plugins: [],
}
