# Midnight Surprise — Setup & Deployment Guide

## 1. Google Sheets + Apps Script Order Backend
Every checkout submission can log directly into Google Sheets and send an email notification to `salmansaad802@gmail.com`.

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet (e.g. `Midnight Surprise Orders`).
2. In the menu bar, click **Extensions → Apps Script**.
3. Delete any starter code in `Code.gs`, paste the full contents of `google-apps-script.js` from this project, and save (`Ctrl+S`).
4. Click **Deploy → New deployment**:
   - **Select type:** Web app
   - **Description:** `Midnight Surprise Order API`
   - **Execute as:** `Me (salmansaad802@gmail.com)`
   - **Who has access:** `Anyone`
5. Click **Deploy**, authorize the requested Google Sheets + Mail permissions, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Create a `.env` file in the project root (copied from `.env.example`) and set:
   ```env
   VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
   *(If `VITE_GOOGLE_SCRIPT_URL` is left empty, the storefront gracefully falls back to WhatsApp order submission so no orders are ever lost.)*

---

## 2. Local Development & Production Build
```bash
npm install
npm run dev      # local preview
npm run build    # outputs production bundle into dist/
```

---

## 3. GitHub Pages + Custom Domain (`midnightsurprise.me`)
1. `vite.config.js` uses `base: './'` so all local images (`assets/products/...` and `assets/brand/...`) load cleanly.
2. `public/CNAME` contains `midnightsurprise.me` and is automatically copied into `dist/CNAME` during `npm run build`.
3. Push your repo to GitHub and enable **Settings → Pages** (either deploy `dist/` via GitHub Actions or `gh-pages` branch).
4. In Namecheap **Advanced DNS** for `midnightsurprise.me`:
   - Add 4 `A` records for `@` pointing to GitHub Pages IPs:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Add a `CNAME` record for `www` pointing to `<your-github-username>.github.io`.
5. Once DNS propagates, enable **Enforce HTTPS** in GitHub Pages settings.
