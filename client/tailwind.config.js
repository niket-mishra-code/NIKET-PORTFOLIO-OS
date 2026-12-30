/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Segoe UI Variable Text"',
          '"Segoe UI"',
          'Inter',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      boxShadow: {
        window: '0 24px 64px -12px rgba(2, 6, 23, 0.58), 0 0 0 1px rgba(255, 255, 255, 0.14)',
        'window-inactive': '0 14px 36px -10px rgba(2, 6, 23, 0.42), 0 0 0 1px rgba(255, 255, 255, 0.09)',
        'window-light': '0 22px 54px -14px rgba(15, 23, 42, 0.24), 0 0 0 1px rgba(15, 23, 42, 0.08)',
        'window-light-inactive': '0 12px 30px -10px rgba(15, 23, 42, 0.16), 0 0 0 1px rgba(15, 23, 42, 0.06)',
        flyout: '0 22px 60px -8px rgba(2, 6, 23, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.14)',
        'flyout-light': '0 22px 52px -12px rgba(15, 23, 42, 0.22), 0 0 0 1px rgba(15, 23, 42, 0.09)',
      },
      keyframes: {
        'window-in': {
          '0%': { opacity: '0', transform: 'scale(0.95) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'menu-up': {
          '0%': { opacity: '0', transform: 'translateY(14px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'menu-fade': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'window-in': 'window-in 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        'menu-up': 'menu-up 200ms cubic-bezier(0.16, 1, 0.3, 1)',
        'menu-fade': 'menu-fade 120ms cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
