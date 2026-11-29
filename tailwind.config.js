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
          DEFAULT: '#D81B4A',   // Crimson Red — primary CTA, nav bar, badges
          hover:   '#B8143D',   // Deeper crimson on hover
          dark:    '#8F0E2E',   // Extra-deep accent (rarely needed)
        },
        rich: '#2B2627',         // Rich Black — headings, footer, secondary
        muted: '#6E6768',        // Muted gray — subtext, placeholders
        borderLight: '#EAE3DF', // Thin hairline borders
        surfaceSoft: '#FDF2F5', // Blush-white — card backs, section bg
        surfaceGray: '#F5F3F0', // Neutral light surface alternative
        // keep 'navy' as an alias so old non-updated spots stay safe
        navy: {
          DEFAULT: '#D81B4A',
          dark:    '#B8143D',
        },
      },
      fontFamily: {
        sans: ['"Cabin"', 'Arial', 'Helvetica', 'sans-serif'],
        nav: ['"Lato"', 'Arial', 'Helvetica', 'sans-serif'],
      },
      maxWidth: {
        container: '1520px',
      },
    },
  },
  plugins: [],
}
