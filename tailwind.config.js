/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: '#FFB3BA',
        cream: '#FFF5EE',
        babyblue: '#B3E5FC',
        gold: '#FFD700',
      },
    },
  },
  plugins: [],
}
