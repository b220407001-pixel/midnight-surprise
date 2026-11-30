import fs from 'fs';
import path from 'path';

const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' };

const decodeHtml = (s = '') => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ').trim();

function extractOriginalPrice(chunk) {
  // 1) Check <del> for original price before discount
  const del = chunk.match(/<del[^>]*>([\s\S]*?)<\/del>/i)?.[1];
  if (del) {
    const t = decodeHtml(del.replace(/<[^>]+>/g, ' '));
    const nums = [...t.matchAll(/(\d[\d,]*(?:\.\d+)?)/g)]
      .map(m => Math.round(Number(m[1].replace(/,/g, ''))))
      .filter(n => Number.isFinite(n) && n >= 100 && n <= 20000);
    if (nums.length) return Math.max(...nums);
  }
  // 2) Fallback: currency-prefixed prices in card
  const text = decodeHtml(chunk.replace(/<[^>]+>/g, ' '));
  const curr = [...text.matchAll(/(?:\u09f3|Tk\.?|BDT)\s*([\d,]+(?:\.\d+)?)/gi)]
    .map(m => Math.round(Number(m[1].replace(/,/g, ''))))
    .filter(n => Number.isFinite(n) && n >= 100 && n <= 20000);
  if (curr.length) return Math.max(...curr);
  return 0;
}

function parseProducts(html) {
  const parts = html.split('<!-- Top Image Area').slice(1);
  const out = [];
  for (const rawPart of parts) {
    const chunk = rawPart.slice(0, 4500);
    const imgTag = chunk.match(/<img[^>]+>/i)?.[0] || '';
    const imgUrl =
      imgTag.match(/data-src=["'](https?:\/\/[^"']+)["']/i)?.[1] ||
      imgTag.match(/src=["'](https?:\/\/[^"']+)["']/i)?.[1] || '';

    const altName = imgTag.match(/alt=["']([^"']+)["']/i)?.[1] || '';
    const hName = chunk.match(/<h[234][^>]*>([\s\S]*?)<\/h[234]>/i)?.[1]?.replace(/<[^>]+>/g, '') || '';
    const name = decodeHtml(altName || hName);

    const price = extractOriginalPrice(chunk);
    if (name && imgUrl && price > 0) {
      out.push({ name, price, imgUrl });
    }
  }
  return out;
}

const top30 = [];
const seen = new Set();

for (let page = 1; page <= 6 && top30.length < 30; page++) {
  const url = page === 1
    ? 'https://perfumecenter.com.bd/shop/?max_price=2000&pc_sort=popularity'
    : `https://perfumecenter.com.bd/shop/page/${page}/?max_price=2000&pc_sort=popularity`;
  const res = await fetch(url, { headers: UA });
  console.log(`Page ${page} status: ${res.status}`);
  if (!res.ok) break;
  const html = await res.text();
  const items = parseProducts(html);
  if (!items.length) break;
  for (const it of items) {
    const k = it.name.toLowerCase();
    if (!seen.has(k) && top30.length < 30) {
      seen.add(k);
      top30.push(it);
    }
  }
}

fs.writeFileSync(path.resolve('_perfume_top30.json'), JSON.stringify(top30, null, 2), 'utf8');
console.log(`\nTop ${top30.length} Most Popular Perfumes (max 2000 BDT):`);
top30.forEach((p, i) => {
  const isPlaceholder = p.imgUrl.includes('woocommerce-placeholder') ? ' [NO PHOTO]' : '';
  console.log(`${String(i + 1).padStart(2, '0')}. ${p.name} — Original: ৳${p.price} | +30%: ৳${Math.round(p.price * 1.30)}${isPlaceholder}`);
});