/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          800: '#0F172A',
          900: '#0A0F1D',
          950: '#060913',
        },
        brand: {
          50: '#F0F7FF',
          100: '#E0EFFE',
          500: '#0284C7',
          600: '#0284C7',
          700: '#0369A1',
        },
        cyan: {
          400: '#22D3EE',
          500: '#06B6D4',
        }
      }
    },
  },
  plugins: [],
}
