/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vcet: {
          navy: '#0b2545',
          'navy-deep': '#091d36',
          'navy-mid': '#0d2b4d',
          slate: '#1e3a5f',
          'slate-light': '#2c4f7c',
          gold: '#e5a916',
          'gold-hover': '#d49b12',
          'gold-soft': '#f5efe0',
          canvas: '#eef2f6',
          'canvas-alt': '#e5ebf3',
          card: '#f7f9fc',
          border: '#cbd5e1',
          ink: '#0f233c',
          'ink-muted': '#334155',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Segoe UI"', 'Roboto', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Poppins"', '"Inter"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        institutional: '0 6px 24px -4px rgba(11, 37, 69, 0.12)',
        card: '0 2px 6px rgba(11, 37, 69, 0.06), 0 1px 2px rgba(11, 37, 69, 0.04)',
      },
    },
  },
  plugins: [],
};
