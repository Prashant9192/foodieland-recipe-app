/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['"Inter"', 'sans-serif'],
        lobster: ['"Lobster"', 'cursive'],
        'eudoxus-sans': ['"Eudoxus Sans"', 'sans-serif'],
      },
      colors: {
        'white': '#FFFFFF',
        'black': '#000000',
        'black-90': 'rgba(0, 0, 0, 0.9)',
        'black-60': 'rgba(0, 0, 0, 0.6)',
        'black-40': 'rgba(0, 0, 0, 0.4)',
        'gray-light': '#C4C4C4',
        'red-like': '#FF6363',
        'gray-icon': '#DBE2E5',
        'blue-light-bg': '#E7F9FD',
        'green-dark': '#357355',
        'green-deep': '#1D483B',
        'green-medium': '#3A795B',
        'white-60': 'rgba(255, 255, 255, 0.6)',
        'white-80': 'rgba(255, 255, 255, 0.8)',
        'blue-dark': '#181945',
        'blue-sky': '#E7FAFE',
      }
    },
  },
  plugins: [],
}
