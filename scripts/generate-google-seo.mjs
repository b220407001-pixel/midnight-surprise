import fs from 'fs';
import path from 'path';

const SITE_URL = 'https://midnightsurprise.me';
const CATALOG_CSV = path.resolve('public/meta-catalog.csv');
const SITEMAP_OUT = path.resolve('public/sitemap.xml');
const ROBOTS_OUT = path.resolve('public/robots.txt');
const GMC_FEED_OUT = path.resolve('public/google-merchant-feed.xml');

if (!fs.existsSync(CATALOG_CSV)) {
  console.error('Missing public/meta-catalog.csv. Run generate-meta-feed.mjs first.');
  process.exit(1);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const rawCsv = fs.readFileSync(CATALOG_CSV, 'utf8').replace(/^\uFEFF/, '');
const parsed = parseCsv(rawCsv).filter((r) => r.some((cell) => cell.trim() !== ''));
const headers = parsed[0].map((h) => h.trim());

const products = parsed.slice(1).map((cols) => {
  const obj = {};
  headers.forEach((h, idx) => {
    obj[h] = (cols[idx] || '').trim();
  });
  return obj;
}).filter((p) => p.id && p.title);

const today = new Date().toISOString().split('T')[0];

// 1. Generate sitemap.xml
const seenUrls = new Set([`${SITE_URL}/`]);
const urlEntries = [
  `  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>`,
];

for (const p of products) {
  const rawLink = p.link || `${SITE_URL}/?product=${encodeURIComponent(p.id)}`;
  const cleanLink = rawLink.split('#')[0];
  if (!cleanLink || seenUrls.has(cleanLink)) continue;
  seenUrls.add(cleanLink);
  urlEntries.push(
    `  <url>\n    <loc>${escapeXml(cleanLink)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
  );
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries.join('\n')}\n</urlset>\n`;
fs.writeFileSync(SITEMAP_OUT, sitemapXml, 'utf8');

// 2. Generate robots.txt
const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
fs.writeFileSync(ROBOTS_OUT, robotsTxt, 'utf8');

// 3. Generate Google Merchant Center XML Feed
const itemsXml = products.map((p) => {
  const link = (p.link || `${SITE_URL}/?product=${encodeURIComponent(p.id)}`).split('#')[0];
  const title = (p.title || '').slice(0, 150);
  const desc = (p.description || p.title || '').slice(0, 5000);
  const availRaw = (p.availability || 'in stock').toLowerCase();
  const availability = availRaw.includes('out') ? 'out_of_stock' : 'in_stock';
  const priceMatch = String(p.price || '0').match(/[\d.]+/);
  const price = priceMatch ? `${priceMatch[0]} BDT` : '0 BDT';
  const brand = p.brand || 'Midnight Surprise';
  const condition = (p.condition || 'new').toLowerCase();

  return [
    '    <item>',
    `      <g:id>${escapeXml(p.id)}</g:id>`,
    `      <g:title>${escapeXml(title)}</g:title>`,
    `      <g:description>${escapeXml(desc)}</g:description>`,
    `      <g:link>${escapeXml(link)}</g:link>`,
    p.image_link ? `      <g:image_link>${escapeXml(p.image_link)}</g:image_link>` : '',
    `      <g:availability>${availability}</g:availability>`,
    `      <g:price>${escapeXml(price)}</g:price>`,
    `      <g:brand>${escapeXml(brand)}</g:brand>`,
    `      <g:condition>${escapeXml(condition)}</g:condition>`,
    `      <g:identifier_exists>no</g:identifier_exists>`,
    '    </item>',
  ].filter(Boolean).join('\n');
}).join('\n');

const gmcXml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n  <channel>\n    <title>Midnight Surprise</title>\n    <link>${SITE_URL}/</link>\n    <description>Midnight Surprise Gift and Cake Delivery in Dhaka</description>\n${itemsXml}\n  </channel>\n</rss>\n`;
fs.writeFileSync(GMC_FEED_OUT, gmcXml, 'utf8');

// 4. Hook into package.json build script
const pkgPath = path.resolve('package.json');
if (fs.existsSync(pkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  if (pkg.scripts?.build && !pkg.scripts.build.includes('generate-google-seo.mjs')) {
    pkg.scripts.build = pkg.scripts.build.replace(
      'node scripts/generate-meta-feed.mjs',
      'node scripts/generate-meta-feed.mjs && node scripts/generate-google-seo.mjs'
    );
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
  }
}

console.log(`Generated sitemap.xml (${seenUrls.size} URLs), robots.txt, and google-merchant-feed.xml (${products.length} products)!`);