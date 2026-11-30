import fs from 'fs';
import path from 'path';

const SITE_URL = 'https://midnightsurprise.me';
const prodPath = path.resolve('src/data/products.json');
const outPath = path.resolve('public/meta-catalog.csv');

const raw = JSON.parse(fs.readFileSync(prodPath, 'utf8'));
const items = Array.isArray(raw) ? raw : (raw.products || []);

const csvEscape = (val = '') => {
  const s = String(val).replace(/\r?\n/g, ' ').trim();
  return `"${s.replace(/"/g, '""')}"`;
};

const toAbsUrl = (img = '') => {
  const s = String(img).trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  return `${SITE_URL}${s.startsWith('/') ? '' : '/'}${s}`;
};

const parsePrice = (p) => {
  if (typeof p === 'number' && p > 0) return p;
  const num = Number(String(p || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : null;
};

const headers = [
  'id',
  'title',
  'description',
  'availability',
  'condition',
  'price',
  'link',
  'image_link',
  'brand',
  'product_type',
];

const rows = [headers.join(',')];
let count = 0;

for (const p of items) {
  const id = p.id;
  const title = (p.name || p.title || '').trim();
  const price = parsePrice(p.price);
  const image = toAbsUrl(p.image || p.img);

  // Meta Commerce Manager requires valid id, title, numeric price, and image_link
  if (!id || !title || !price || !image) continue;

  const desc = (p.description || `${title} — Midnight 12:00 AM delivery across Dhaka City by Midnight Surprise.`).trim();
  const link = `${SITE_URL}/?product=${encodeURIComponent(String(id))}`;
  const category = (p.category || 'Gifts').trim();

  rows.push([
    csvEscape(id),
    csvEscape(title.slice(0, 150)),
    csvEscape(desc.slice(0, 5000)),
    csvEscape('in stock'),
    csvEscape('new'),
    csvEscape(`${price} BDT`),
    csvEscape(link),
    csvEscape(image),
    csvEscape('Midnight Surprise'),
    csvEscape(category),
  ].join(','));
  count++;
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, rows.join('\n') + '\n', 'utf8');
console.log(`Generated Meta Catalog feed: ${count} products -> public/meta-catalog.csv`);