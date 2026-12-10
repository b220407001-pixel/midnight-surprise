import fs from 'fs';
import path from 'path';

const PAGE_ID = '104735024240524';
const TMP_DIR = '.tmp-fb-batch';
const PROCESSED_FILE = path.join(TMP_DIR, 'processed.json');
const CURSOR_FILE = path.join(TMP_DIR, 'graph-cursor.json');
const BATCH_SIZE = 10;

fs.mkdirSync(TMP_DIR, { recursive: true });

// 1. Load token from .env.local / .env / process.env
function loadEnv(file) {
  if (!fs.existsSync(file)) return {};
  const out = {};
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '').trim();
  }
  return out;
}
const env = { ...loadEnv('.env'), ...loadEnv('.env.local'), ...process.env };
let token = env.META_PAGE_ACCESS_TOKEN || env.META_PAGE_ACCESS_TOKEN || env.FACEBOOK_PAGE_ACCESS_TOKEN || env.FB_PAGE_ACCESS_TOKEN || env.FACEBOOK_ACCESS_TOKEN || env.META_ACCESS_TOKEN || env.META_SYSTEM_USER_TOKEN;

if (!token) {
  console.error('\n[!] Token not found in .env or .env.local.');
  console.error('Add this line to .env.local (from Vercel env vars) and run again:');
  console.error('FACEBOOK_ACCESS_TOKEN=your_meta_token_here\n');
  process.exit(1);
}

// Resolve Page Access Token if System User token was given
async function resolvePageToken(rawToken) {
  try {
    const r = await fetch(`https://graph.facebook.com/v21.0/me/accounts?fields=id,access_token&access_token=${encodeURIComponent(rawToken)}`);
    const j = await r.json();
    const page = (j.data || []).find((p) => String(p.id) === PAGE_ID);
    if (page?.access_token) return page.access_token;
  } catch {}
  return rawToken;
}

const processed = fs.existsSync(PROCESSED_FILE) ? JSON.parse(fs.readFileSync(PROCESSED_FILE, 'utf8')) : {};
const seenIds = new Set(Array.isArray(processed) ? processed : Object.keys(processed));

// Also collect existing fb photo IDs already in public/assets/products/
const existingDir = 'public/assets/products';
if (fs.existsSync(existingDir)) {
  for (const f of fs.readdirSync(existingDir)) {
    const m = f.match(/(\d{12,})/);
    if (m) seenIds.add(m[1]);
  }
}

const pageToken = await resolvePageToken(token);
let nextUrl = fs.existsSync(CURSOR_FILE)
  ? JSON.parse(fs.readFileSync(CURSOR_FILE, 'utf8')).nextUrl
  : `https://graph.facebook.com/v21.0/${PAGE_ID}/photos?type=uploaded&fields=id,images,name,created_time&limit=50&access_token=${encodeURIComponent(pageToken)}`;

// Ensure token is attached to saved cursor
if (nextUrl && !nextUrl.includes('access_token=')) {
  nextUrl += `&access_token=${encodeURIComponent(pageToken)}`;
}

// Clean previous fast-*.jpg files
for (const f of fs.readdirSync(TMP_DIR)) {
  if (/^fast-\d+\.jpg$/.test(f)) fs.unlinkSync(path.join(TMP_DIR, f));
}

const picked = [];
let pagesChecked = 0;

while (picked.length < BATCH_SIZE && nextUrl && pagesChecked < 6) {
  pagesChecked++;
  const res = await fetch(nextUrl);
  const data = await res.json();
  if (data.error) {
    console.error('Graph API Error:', data.error.message);
    process.exit(1);
  }
  const photos = data.data || [];
  for (const ph of photos) {
    if (picked.length >= BATCH_SIZE) break;
    if (seenIds.has(String(ph.id))) continue;
    const imgs = (ph.images || []).slice().sort((a, b) => (b.width * b.height) - (a.width * a.height));
    const best = imgs[0];
    if (!best || Math.max(best.width || 0, best.height || 0) < 720) {
      seenIds.add(String(ph.id));
      continue;
    }
    const imgRes = await fetch(best.source);
    if (!imgRes.ok) continue;
    const buf = Buffer.from(await imgRes.arrayBuffer());
    if (buf.length < 45000) {
      seenIds.add(String(ph.id));
      continue;
    }
    const idx = picked.length + 1;
    const filename = `fast-${idx}.jpg`;
    fs.writeFileSync(path.join(TMP_DIR, filename), buf);
    picked.push({
      idx,
      id: String(ph.id),
      filename,
      w: best.width,
      h: best.height,
      kb: Math.round(buf.length / 1024),
      caption: (ph.name || '').replace(/\s+/g, ' ').slice(0, 110)
    });
    seenIds.add(String(ph.id));
  }
  nextUrl = data.paging?.next || null;
}

fs.writeFileSync(PROCESSED_FILE, JSON.stringify([...seenIds], null, 2), 'utf8');
if (nextUrl) fs.writeFileSync(CURSOR_FILE, JSON.stringify({ nextUrl }, null, 2), 'utf8');

if (!picked.length) {
  console.log('No new HD photos found! (Delete .tmp-fb-batch/graph-cursor.json to rescan from newest)');
  process.exit(0);
}

// Save batch manifest for Copilot
fs.writeFileSync(path.join(TMP_DIR, 'current-batch.json'), JSON.stringify(picked, null, 2), 'utf8');

// Generate clean review.html
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Fast HD Batch — Midnight Surprise</title>
<style>
  body{font-family:system-ui,sans-serif;background:#FDF2F5;margin:0;padding:24px;color:#171717}
  h1{margin:0 0 6px;font-size:22px}
  p.sub{margin:0 0 18px;color:#525252;font-size:13px}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:16px}
  .card{background:#fff;border-radius:14px;padding:12px;border:1px solid #F5DCE3;box-shadow:0 4px 14px rgba(0,0,0,.04);display:flex;flex-direction:column}
  .card img{width:100%;height:280px;object-fit:cover;border-radius:10px;background:#f5f5f5}
  .meta{display:flex;justify-content:space-between;font-size:12px;color:#666;margin:8px 0 4px}
  .num{font-weight:800;color:#D81B4A;font-size:15px}
  .cap{font-size:11px;color:#555;min-height:16px;margin-bottom:8px}
  .row{display:flex;gap:8px;align-items:center;margin-top:auto}
  input[type=number]{flex:1;padding:8px 10px;border:1px solid #d4d4d4;border-radius:8px;font-size:14px}
  label{font-size:13px;display:flex;align-items:center;gap:4px;cursor:pointer;white-space:nowrap}
  .bar{position:sticky;bottom:14px;margin-top:20px;text-align:center}
  button{background:#D81B4A;color:#fff;border:none;padding:12px 26px;border-radius:999px;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 8px 20px rgba(216,27,74,.3)}
  button:hover{background:#b8153d}
</style>
</head>
<body>
  <h1>Fast HD Batch (${picked.length} photos) — Midnight Surprise</h1>
  <p class="sub">All photos are verified HD (&ge;720px). Enter BDT prices or check Skip, then click Copy Prices and paste into Copilot Chat.</p>
  <div class="grid">
    ${picked.map((p) => `<div class="card">
      <img src="${p.filename}" alt="#${p.idx}" />
      <div class="meta"><span class="num">#${p.idx}</span><span>${p.w}&times;${p.h}px &middot; ${p.kb} KB</span></div>
      <div class="cap">${p.caption.replace(/</g, '&lt;')}</div>
      <div class="row">
        <input type="number" id="p-${p.idx}" placeholder="Price (BDT)" />
        <label><input type="checkbox" id="s-${p.idx}" /> Skip</label>
      </div>
    </div>`).join('')}
  </div>
  <div class="bar"><button onclick="copyAll()">Copy Prices for Copilot</button></div>
  <script>
    function copyAll(){
      const parts=[];
      for(let i=1;i<=${picked.length};i++){
        const skip=document.getElementById('s-'+i).checked;
        const val=document.getElementById('p-'+i).value.trim();
        parts.push(i+': '+(skip?'skip':(val||'skip')));
      }
      const out=parts.join(', ');
      navigator.clipboard.writeText(out).then(()=>alert('Copied! Paste into Copilot Chat:\\n\\n'+out));
    }
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(TMP_DIR, 'review.html'), html, 'utf8');
console.log(`SUCCESS! Downloaded ${picked.length} HD photos in seconds -> .tmp-fb-batch/review.html`);