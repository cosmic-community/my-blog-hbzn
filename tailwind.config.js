/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#faf7f2',
        ink: '#1a1815',
        gold: {
          DEFAULT: '#b08d57',
          light: '#c9a877',
          dark: '#8c6d3f',
        },
        stone: {
          50: '#f8f6f3',
          100: '#efe9e2',
          200: '#ddd3c7',
          300: '#c4b5a3',
          400: '#a8927a',
          500: '#8c7560',
          600: '#6f5c4c',
          700: '#574839',
          800: '#3a2f26',
          900: '#1a1815',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}