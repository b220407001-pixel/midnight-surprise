/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Minimalist Luxury palette (White + Charcoal + Deep Burgundy) ──
        brand: {
          DEFAULT: '#7F1D32',   // Deep Burgundy — restrained editorial accent
          hover:   '#651527',   // Deeper burgundy on hover
          dark:    '#4A0D1B',   // Deepest burgundy accent
        },
        rich: '#1C1917',         // Soft Charcoal — headings, primary ink
        muted: '#57534E',        // Warm Stone Gray — subtext, placeholders
        borderLight: '#E7E5E4',  // Crisp 1px hairline border
        surfaceSoft: '#FAF9F7',  // Warm Alabaster — subtle surface contrast
        surfaceGray: '#F5F5F4',  // Neutral stone surface
        // keep 'navy' as an alias so old non-updated spots stay safe
        navy: {
          DEFAULT: '#7F1D32',
          dark:    '#651527',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', '"Hind Siliguri"', 'Georgia', 'serif'],
        nav: ['"Inter"', '"Hind Siliguri"', 'sans-serif'],
      },
      maxWidth: {
        container: '1520px',
      },
    },
  },
  plugins: [],
}
