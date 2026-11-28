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
          DEFAULT: '#0b2345',
          dark: '#071830',
        },
        muted: '#7A7A7A',
        borderLight: '#E9E9E9',
        surfaceSoft: '#f7f7f7',
      },
      fontFamily: {
        sans: ['"Cabin"', 'Arial', 'Helvetica', 'sans-serif'],
        nav: ['"Lato"', 'Arial', 'Helvetica', 'sans-serif'],
      },
      maxWidth: {
        container: '1222px',
      },
    },
  },
  plugins: [],
}
