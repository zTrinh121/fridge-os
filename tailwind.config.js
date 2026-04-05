/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C44A3A',
        secondary: '#D97A2B',
        accent: '#F2D479',
        success: '#6FAF4F',
      },
    },
  },
  plugins: [],
}