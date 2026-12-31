/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vcet: {
          navy: '#0b2545',
          'navy-deep': '#081b33',
          'navy-mid': '#0d2b4d',
          slate: '#1e3a5f',
          'slate-light': '#2c4f7c',
          gold: '#e5a916',
          'gold-hover': '#cf950b',
          'gold-soft': '#fef8e7',
          surface: '#f8fafc',
          border: '#e2e8f0',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        institutional: '0 4px 20px -2px rgba(11, 37, 69, 0.08)',
        card: '0 1px 3px rgba(11, 37, 69, 0.06), 0 1px 2px rgba(11, 37, 69, 0.04)',
      },
    },
  },
  plugins: [],
};
