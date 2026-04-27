/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f9f1',
          100: '#e1f1de',
          200: '#c5e3bf',
          300: '#9dce94',
          400: '#6eb162',
          500: '#4d9441',
          600: '#3b7731',
          700: '#305f29',
          800: '#294c24',
          900: '#234020',
          950: '#0f220e',
        },
      },
    },
  },
  plugins: [],
}