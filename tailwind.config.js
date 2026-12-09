/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: { maroon: '#541B24', gold: '#D6AD60', ivory: '#FFF8EB', brown: '#35251E', saffron: '#D98B35' },
      fontFamily: { telugu: ['Noto Sans Telugu', 'sans-serif'], serif: ['Cormorant Garamond', 'Noto Serif Telugu', 'serif'] }
    }
  },
  plugins: []
};
