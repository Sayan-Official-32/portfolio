/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily:{
        sora:["Sora", 'sans-serif']
      },
      animation: {
        flicker: 'flicker 5s linear infinite',
      },
      keyframes: {
        flicker: {
          '0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100%': { opacity: '0.99', filter: 'drop-shadow(0 0 10px rgba(250,204,21,0.6))' },
          '20%, 21.999%, 63%, 63.999%, 65%, 69.999%': { opacity: '0.1', filter: 'none' },
        }
      }
    },
  },
  plugins: [],
}