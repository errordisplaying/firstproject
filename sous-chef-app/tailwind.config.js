/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'dm-sans': ['DM Sans', 'sans-serif'],
        'caveat': ['Caveat', 'cursive'],
      },
      colors: {
        'sous-brown': {
          50: '#FFFBF5',
          100: '#FFF8F0',
          200: '#F5E6D3',
          300: '#EBD4B9',
          400: '#D4A574',
          500: '#C89950',
          600: '#8B5A3C',
          700: '#6B4423',
          800: '#5A3621',
          900: '#4A3235',
        }
      }
    },
  },
  plugins: [],
}
