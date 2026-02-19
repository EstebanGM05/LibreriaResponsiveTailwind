/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./html/**/*.{html,js}", "./**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'bright-red': '#f60e0e',
        'light-red': '#f84c4c',
        'dark-red': '#bb0707',
        'dark-bg': '#1a1a1a',
        'grey-bg': '#d9d9d9',
        'price-green': '#26de26',
      },
      fontFamily: {
        'bangers': ['Bangers', 'cursive'],
        'roboto': ['Roboto', 'sans-serif'],
      },
      boxShadow: {
        'custom': '0 4px 15px rgba(0, 0, 0, 0.3)',
      }
    },
  },
  plugins: [],
}
