/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { 800: '#1d4a38', 900: '#123226', 950: '#0b1f17' },
        leaf: { 400: '#5fbf7f', 500: '#3a9d5d', 600: '#2d8049' },
        cream: { 50: '#fdfbf5', 100: '#faf6ec', 200: '#f1ead8' },
        gold: { 400: '#dcb84a', 500: '#c9a227', 600: '#a8841a' },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: { soft: '0 8px 30px -12px rgba(18,50,38,0.18)' },
    },
  },
  plugins: [],
}
