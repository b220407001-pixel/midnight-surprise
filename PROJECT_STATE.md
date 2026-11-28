# Midnight Surprise — Project State (Phase 1)

## 1. Domain & Hosting
- **Finalized Custom Domain:** `midnightsurprise.me`
- **Registrar:** Namecheap (1-year free domain via GitHub Student Pack)
- **Status:** Claimed; ready for DNS/hosting setup in Phase 2.

---

## 2. Design Reference Study (`https://giftrosesbd.com/`)

### Overall Layout & Section Cadence
- **Container:** Full-width wrapper with centered `1222px` max-width content container.
- **Homepage Flow:** Sticky 2-tier header → Full-width hero carousel → 3-column overlapping portrait photo strip → Content/spacer → Solid `#0b2345` pre-footer band → Full-width `#000000` footer.
- **Shop/Archive Flow:** Header → Intro → Breadcrumb & toolbar (grid column toggles `2/3/4`, sort, per-page) → 3-column product grid (`12px` gap) → Pagination → Footer.
- **Floating Utility:** Fixed circular WhatsApp/chat button at bottom-right.

### Color Palette
- **Page Background:** `#FFFFFF`
- **Surfaces:** `#FFFFFF` (cards/main), `#0b2345` (nav bar & pre-footer band), `#000000` (footer), `#f7f7f7` (`#efefef` hover, secondary button surface)
- **Primary Accent:** `#0b2345` (nav bar, search button, discount badges, primary CTAs)
- **Secondary Accent:** `#000000` (CTA hover & footer), `#459647` (success), `#E0B252` (warning)
- **Text:** `#000000` (body), `#1e1e1e` / `#333333` (headings/titles), `#7A7A7A` (strikethrough/muted), `#FFFFFF` / `rgba(255,255,255,0.8)` (on dark surfaces)
- **Borders:** `#E9E9E9` on light surfaces; `rgba(255,255,255,0.1–0.25)` on dark footer cards

### Typography Feel
- **Body & Headings:** `"Cabin", Arial, Helvetica, sans-serif` — body `14px` (`400`), headings/titles `600`, widget titles `16px` (`600`, `uppercase`).
- **Navigation / Header:** `"Lato", Arial, Helvetica, sans-serif` — `13px`, `700`, `uppercase`.
- **Case Style:** Uppercase for nav links, category triggers, badges, and CTAs; sentence/title case for product titles and body copy.

### Header (Desktop & Mobile)
- **Utility Row (`65px` desktop / `60px` mobile):** Left logo, centered pill search bar (`border-radius: 35px`, `2px` border, `#0b2345` submit button), right account & cart icons with count badge.
- **Secondary Nav Bar (desktop only):** Full-width `#0b2345` bar with left `CATEGORIES` dropdown trigger + horizontal uppercase links. Sticky on scroll with slide transition and shadow.
- **Mobile:** Secondary bar collapses into a `340px` left slide-out drawer with search, `MENU` / `CATEGORIES` tabs, and vertical category list.

### Hero Section
- Full-width edge-to-edge image carousel (`~420px–500px` desktop height), scaling proportionally on mobile.
- Text/badges/pill CTAs aligned inside slide composition, with a 3-column portrait photo strip (`600x800` / `778x800`) slightly overlapping the hero's bottom edge.

### Category Grid
- No standalone homepage category-card grid on reference; categories live in the desktop header dropdown and mobile drawer (`150x150` square icons + uppercase labels). *(For Midnight Surprise, we can adapt this into a clean responsive category grid on the homepage as planned in Phase 2.)*

### Product Card Style
- **Grid:** 3 columns desktop (`12px` gap; `2/3/4` toggles in archive), 2 columns / 1 column on smaller viewports.
- **Card:** White background, `1px` border, sharp corners (`0px` radius), no heavy shadow.
- **Image & Badges:** `1:1` square (`430x430`) image with top-left pill discount badge (`border-radius: 12px`, `#0b2345`, white `12px` `600` uppercase text).
- **Content & CTA:** Left-aligned title (`Cabin`, `600`, `#333333`), inline strikethrough original + bold current price, full-width primary CTA (`40px` height, `4px` radius, `#0b2345` bg, `#FFFFFF` uppercase text; darkens to `#000000` on hover with image fade).

### Footer Structure
- `#000000` background: 3-column row of bordered trust/info cards (stacking to 1 column on mobile) → centered row of square social icon buttons → bottom copyright bar (left copyright, right credit). No multi-column link directory or newsletter form.

---

## 3. Brand Content (GoDaddy) & Product Catalog (Facebook)

### Brand Identity & Copy (from `https://midnightsurprise1.godaddysites.com/`)
- **Brand Name:** Midnight Surprise (also styled `Midnight surprise`)
- **Tagline / Hero Copy:**
  - **Page Title:** Birthday Arrangements for Every Celebration
  - **Hero Headline:** Unique Gifts for Every Occasion
  - **Hero Subcopy:** Find the perfect gift for your loved ones at Midnight Surprise
  - **Welcome Banner:** Welcome to Midnight Surprise Gift Shop — Discover surprise gifts delivered at midnight! Celebrate all occasions with custom packages and special arrangements for your loved ones.
- **About Us:**
  > Midnight Surprise offers a unique gift delivery service, sending surprise gifts at 12:01 AM on any occasion, from birthdays and anniversaries to apologies. We curate a wide range of packages, including cakes from luxury brands, flower bouquets, chocolate and snack baskets, decorations, perfumes, clothing, groceries, and fruit baskets. Customers can also customize their own gift packages to celebrate their loved ones.
- **Contact & Location:**
  - **WhatsApp:** `+8801814790752` (`https://wa.me/8801814790752`)
  - **Phone:** `01814790752` (`tel:01814790752`)
  - **Address:** Shop 02, Concord Tower, Kataban, Dhaka, Bangladesh
  - **Service Area:** Dhaka, Bangladesh
  - **Delivery Time:** 12:01 AM midnight delivery
- **Social Links:**
  - **Facebook:** `https://www.facebook.com/surprise.midnight` (also `https://www.facebook.com/104735024240524`)
- **Delivery, Return & Refund Policy (from `/terms-and-conditions`):**
  - **Midnight Delivery Guarantee:** If scheduled delivery time is missed or midnight delivery fails due to Midnight Surprise's fault, the delivery charge is waived (Clause 8 also notes: if delayed > 2 hours, delivery charge is free).
  - **Customized Orders:** Cannot be cancelled or modified, even if delivery is delayed.
  - **Return Policy:** 7-day return window from receipt for defective, damaged, or wrong items in original condition/packaging with tags and receipt (customized, sale/special-offer, and used items excluded).
  - **Refund Policy:** Processed within 7–14 business days after inspection; delivery charge refunded if delayed > 6 hours due to Midnight Surprise's fault.
- **FAQ:** None present on GoDaddy site.
- **Downloaded Brand Assets (`public/assets/brand/`):**
  - `assets/brand/logo.jpg`
  - `assets/brand/cover-banner.jpg`
  - `assets/brand/about-feature.jpg`
  - `assets/brand/contact-feature.jpg`

### Product Catalog (Facebook + Cached Catalog + GoDaddy Store Check)
- **GoDaddy Store (`/shop/ols/all`):** Checked live in browser; currently empty (`"New products are coming soon!"`).
- **Merged & Deduplicated Catalog (`src/data/products.json`):**
  - **Total Unique Products:** **55** (40 from cached `midnight_surprise_40_products.csv` + 15 unique from `https://www.facebook.com/surprise.midnight/`; duplicate `2,000 Roses Heart Arrangement` removed).
  - **Pricing Summary:** **45 products** with explicit BDT prices (`৳2,000`–`৳2,75,000`, including sale/original prices on 20 items); **10 products** marked `"Contact for price"`.
  - **Images:** All **55** product images saved locally as `<200 KB` high-resolution WebP in `public/assets/products/`, referenced without a leading slash (e.g., `assets/products/ms-001-flower-bouquet-with-chocolate.webp`).
  - **Category Breakdown:**
    - `Gifts`: 23
    - `Combos`: 21
    - `Flowers`: 7
    - `Balloons`: 2
    - `Cakes`: 2
