# Midnight Surprise — Universal AI Agent Handoff Guide

This document gives any AI coding agent (Manus, Grok, Claude, ChatGPT, Cursor, Antigravity, etc.) everything needed to safely understand, edit, and deploy the **Midnight Surprise** e-commerce storefront.

---

## 1. Project Overview & Stack

- **Repository:** `https://github.com/b220407001-pixel/midnight-surprise` (branch: `main`)
- **Live Domain:** `https://midnightsurprise.me` (GitHub Pages with custom domain + HTTPS enforced)
- **Tech Stack:** React 18 + Vite 7 (`base: './'`) + Tailwind CSS + Lucide Icons
- **Auto-Deployment:** Every push to `main` triggers `.github/workflows/deploy.yml`, which runs `npm ci`, injects `VITE_GOOGLE_SCRIPT_URL` from GitHub Actions Secrets, builds `./dist`, and deploys to GitHub Pages.
- **Brand Palette:**
  - Primary Brand Crimson: `#C8102E` (`bg-brand`, hover `#A00D25` / `bg-brand-hover`)
  - Rich Black: `#111111` (`text-rich`)
  - Crisp White: `#FFFFFF`
  - Soft Blush Surface: `#FFF5F6` (`bg-surfaceSoft`)

---

## 2. Key File Map

| File | Purpose |
|---|---|
| `src/data/products.json` | Master product catalog (currently 55 real products). |
| `public/assets/products/` | Local compressed `.webp` product images. |
| `public/assets/brand/` | Brand logo, cover banner (`cover-banner.jpg`), founder photo (`founder-delivery.webp`). |
| `src/components/Header.jsx` | Top bar, search, category navigation, and cart badge. |
| `src/components/Hero.jsx` | 2-column split hero (left: CTA card, right: full uncropped `cover-banner.jpg`) + 3-column trust strip. |
| `src/components/FounderSection.jsx` | `#about` section below Hero (`Surprise Gifts Delivered at Midnight` + founder photo). |
| `src/components/CheckoutModal.jsx` | Checkout form, manual payment selector (bKash / Nagad / Eastern Bank PLC with Copy buttons), TrxID field, client-side Canvas-compressed payment screenshot upload (`maxWidth: 1200`, JPEG `0.75`), and WhatsApp fallback (`+8801814790752`). |
| `src/components/BrandSections.jsx` | Policies, Contact info, Pre-footer CTA band, and Footer. |
| `src/utils/whatsapp.js` | WhatsApp link/message builders, Dhaka delivery areas, slots, and `formatBDT`. |
| `google-apps-script.js` | Google Apps Script backend (`doPost` / `doGet`) that logs orders to `Orders` sheet, saves payment screenshots to Google Drive (`Midnight Surprise Payment Screenshots`), and emails `salmansaad802@gmail.com` with the attached proof. |
| `.github/workflows/deploy.yml` | GitHub Actions CI/CD workflow for GitHub Pages. |

---

## 3. Strict Rules (DO NOT BREAK THESE)

1. **NEVER use external, hotlinked, stock, or placeholder images.**
   - Do NOT use Unsplash, Pexels, `scontent.*.fbcdn.net`, or any external URL in `products.json` or components.
   - All images must be real Midnight Surprise assets stored locally inside `public/assets/products/` or `public/assets/brand/`, compressed to `.webp` (`< 200 KB`).
2. **NO leading slashes on asset paths.**
   - Vite uses `base: './'` for GitHub Pages. Always reference images as `"assets/products/example.webp"` (NEVER `"/assets/products/example.webp"`).
3. **NEVER hardcode secrets or Web App URLs in source files.**
   - `CheckoutModal.jsx` reads `import.meta.env.VITE_GOOGLE_SCRIPT_URL`.
   - For local builds, put `VITE_GOOGLE_SCRIPT_URL=...` in `.env` (gitignored).
   - For production builds, `deploy.yml` injects `${{ secrets.VITE_GOOGLE_SCRIPT_URL }}` from GitHub Repository Secrets.
4. **Update hardcoded product counts when adding/removing products.**
   - Check `Hero.jsx` (`Shop All XX Gifts`) and `FounderSection.jsx` (`XX+`) whenever the length of `src/data/products.json` changes.
5. **Always verify with `npm run build`** before committing and pushing to `main`.

---

## 4. Product JSON Schema (`src/data/products.json`)

Every entry in `src/data/products.json` follows this exact structure:

```json
{
  "id": "ms-056",
  "name": "Exact Product Title",
  "price": 3500,
  "originalPrice": null,
  "category": "Combos",
  "description": "Full product description.",
  "image": "assets/products/ms-056-exact-product-title.webp",
  "badge": null,
  "inStock": true
}
```

- **Allowed `category` values:** `"Gifts"`, `"Combos"`, `"Flowers"`, `"Balloons"`, `"Cakes"`
- **`price` / `originalPrice`:** Integer in BDT, or `null` if `"Contact for price"`.
- **`badge`:** Optional short string (e.g., `"Popular"`, `"Custom Order"`) or `null`.

---

## 5. Google Sheets + Drive + Gmail Backend (`google-apps-script.js`)

- **How it works:**
  1. `CheckoutModal.jsx` submits order JSON + Base64 JPEG payment screenshot (`mode: 'no-cors'`) to `VITE_GOOGLE_SCRIPT_URL`.
  2. `doPost(e)` in `google-apps-script.js` decodes `screenshotBase64`, saves the file in the Google Drive folder `Midnight Surprise Payment Screenshots` (auto-created if missing), appends a row to the `Orders` tab of the `Midnight Surprise Orders` Google Sheet (including `TrxID / Sender` and `Payment Screenshot Link`), and sends an email via `MailApp.sendEmail` to `salmansaad802@gmail.com` with the screenshot attached.
- **When to redeploy Apps Script:**
  - Editing `google-apps-script.js` in this GitHub repo does **not** automatically update Google Apps Script.
  - Whenever `google-apps-script.js` is changed, paste the updated code into the Apps Script project, save, and go to **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. (Keep the same deployment so the existing `VITE_GOOGLE_SCRIPT_URL` does not change.)
  - If new Google API scopes are added (e.g. `DriveApp`, `MailApp`), run `doPost` once in the Apps Script editor to complete the OAuth **Review permissions → Allow** prompt.
