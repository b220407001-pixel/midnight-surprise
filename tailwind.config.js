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
          DEFAULT: '#9E3248',   // Crimson Red — primary CTA, nav bar, badges
          hover:   '#822538',   // Deeper crimson on hover
          dark:    '#631B2A',   // Extra-deep accent (rarely needed)
        },
        rich: '#2B2627',         // Rich Black — headings, footer, secondary
        muted: '#6E6768',        // Muted gray — subtext, placeholders
        borderLight: '#EAE3DF', // Thin hairline borders
        surfaceSoft: '#FAF4F1', // Blush-white — card backs, section bg
        surfaceGray: '#F5F3F0', // Neutral light surface alternative
        // keep 'navy' as an alias so old non-updated spots stay safe
        navy: {
          DEFAULT: '#9E3248',
          dark:    '#822538',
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
