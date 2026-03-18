/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // "serif" (used for headings) → Space Grotesk: bold, geometric, techy
        serif: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        // "sans" (used for body) → Inter: clean, highly readable
        sans:  ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink:    '#0a0a0f',  // near-black — darkest bg, dark buttons
        mist:   '#111118',  // slightly lighter dark — alternate sections, cards
        stone:  '#94a3b8',  // cool muted gray — labels, metadata, secondary text
        edge:   '#1e2030',  // dark border / divider
        accent: '#22d3ee',  // cyan — primary accent, highlights, active states
        pop:    '#f97316',  // orange — secondary accent
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.65s ease forwards',
      },
    },
  },
  plugins: [],
}
