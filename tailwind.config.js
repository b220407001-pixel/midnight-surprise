/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── NEW brand palette (Crimson Red + Rich Black + White) ──
        brand: {
          DEFAULT: '#C8102E',   // Crimson Red — primary CTA, nav bar, badges
          hover:   '#A00D25',   // Deeper crimson on hover
          dark:    '#7A0820',   // Extra-deep accent (rarely needed)
        },
        rich: '#111111',         // Rich Black — headings, footer, secondary
        muted: '#7A7A7A',        // Muted gray — subtext, placeholders
        borderLight: '#E9E9E9', // Thin hairline borders
        surfaceSoft: '#FFF5F6', // Blush-white — card backs, section bg
        surfaceGray: '#F8F8F8', // Neutral light surface alternative
        // keep 'navy' as an alias so old non-updated spots stay safe
        navy: {
          DEFAULT: '#C8102E',
          dark:    '#A00D25',
        },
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
