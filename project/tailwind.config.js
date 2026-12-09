/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: 'var(--color-bg)',
        deep: 'var(--color-surface)',
        layer: 'var(--color-layer)',
        ivory: 'var(--color-text)',
        lavender: 'var(--color-accent)',
        mist: 'var(--color-accent-2)',
        gold: 'var(--color-gold)',
        clover: 'var(--color-green)',
        muted: 'var(--color-muted)',
        error: 'var(--color-error)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
    },
  },
  plugins: [],
};
