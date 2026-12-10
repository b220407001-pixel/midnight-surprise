import { useEffect, useMemo, useState } from 'react';
import productsData from '../data/products.json';
import foodCourtData from '../data/food-court.json';

const DHAKA_AREAS = [
  'Dhanmondi',
  'Uttara',
  'Banani',
  'Gulshan',
  'Mirpur',
  'Mohammadpur',
  'Bashundhara R/A',
  'Baily Road',
  'Wari',
  'Khilgaon',
];

const WHATSAPP_NUMBER = '8801814790752';

function getDhakaNow() {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utcMs + 6 * 3600000);
}

function getMidnightCountdown() {
  const dhaka = getDhakaNow();
  const h = dhaka.getHours();
  const m = dhaka.getMinutes();
  const s = dhaka.getSeconds();
  const isNightVibe = h >= 21 || h < 4;

  // Cutoff at 11:00 PM (23:00) for same-night 12:00 AM delivery
  let targetSec = 23 * 3600;
  const nowSec = h * 3600 + m * 60 + s;
  let mode = 'cutoff';

  if (h === 23) {
    mode = 'express';
    targetSec = 24 * 3600;
  }

  let diff = targetSec - nowSec;
  if (diff < 0) diff += 24 * 3600;

  const hrs = String(Math.floor(diff / 3600)).padStart(2, '0');
  const mins = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
  const secs = String(diff % 60).padStart(2, '0');

  return { hrs, mins, secs, mode, isNightVibe };
}

export default function MidnightDynamics() {
  const [timer, setTimer] = useState(getMidnightCountdown);
  const [proof, setProof] = useState(null);
  const [proofVisible, setProofVisible] = useState(false);
  const [toast, setToast] = useState(null);
  const [finderOpen, setFinderOpen] = useState(false);
  const [occasion, setOccasion] = useState('Birthday');
  const [budget, setBudget] = useState('any');

  const catalog = useMemo(() => {
    return Array.isArray(productsData) ? productsData : (productsData.products || []);
  }, []);

  const foodItems = useMemo(() => {
    return Array.isArray(foodCourtData) ? foodCourtData : [];
  }, []);

  // 1. Live Dhaka Countdown + Auto Night-Vibe check
  useEffect(() => {
    const id = setInterval(() => setTimer(getMidnightCountdown()), 1000);
    return () => clearInterval(id);
  }, []);

  // 2. Social Proof Live Order Notification (every 45s — round-robin across all sectors)
  useEffect(() => {
    const isValid = (p) => Boolean((p?.name || p?.title) && (p?.image || p?.img));

    const sectorMap = new Map();
    for (const p of catalog) {
      if (!isValid(p)) continue;
      const key = (p.category || 'Gifts').trim();
      if (!sectorMap.has(key)) sectorMap.set(key, []);
      sectorMap.get(key).push(p);
    }

    const validFood = foodItems.filter(isValid);
    if (validFood.length) {
      sectorMap.set('Food Cart', validFood);
    }

    const sectors = Array.from(sectorMap.values()).filter((list) => list.length > 0);
    if (!sectors.length) return;

    // Shuffle initial sector order so every visit starts fresh, then rotate strictly 1 per sector
    for (let i = sectors.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [sectors[i], sectors[j]] = [sectors[j], sectors[i]];
    }

    let sectorIdx = 0;
    const lastPickedBySector = new Map();
    let hideTimeout;

    const showNextSectorProof = () => {
      if (document.visibilityState !== 'visible') return;
      const bucket = sectors[sectorIdx % sectors.length];
      sectorIdx = (sectorIdx + 1) % sectors.length;

      let pickIdx = Math.floor(Math.random() * bucket.length);
      if (bucket.length > 1 && pickIdx === lastPickedBySector.get(bucket)) {
        pickIdx = (pickIdx + 1) % bucket.length;
      }
      lastPickedBySector.set(bucket, pickIdx);

      const item = bucket[pickIdx];
      const area = DHAKA_AREAS[Math.floor(Math.random() * DHAKA_AREAS.length)];
      const minsAgo = 1 + Math.floor(Math.random() * 14);
      setProof({
        name: item.name || item.title,
        image: item.image || item.img,
        area,
        minsAgo,
      });
      setProofVisible(true);
      clearTimeout(hideTimeout);
      hideTimeout = setTimeout(() => setProofVisible(false), 5500);
    };

    const firstTimer = setTimeout(showNextSectorProof, 14000);
    const loopTimer = setInterval(showNextSectorProof, 45000);

    return () => {
      clearTimeout(firstTimer);
      clearInterval(loopTimer);
      clearTimeout(hideTimeout);
    };
  }, [catalog, foodItems]);

  // 3. Add-to-Cart Bounce Effect + Toast
  useEffect(() => {
    let toastTimer;
    const handleClick = (e) => {
      const btn = e.target?.closest?.('button');
      if (!btn) return;
      const label = (btn.textContent || '').trim().toLowerCase();
      if (!label.includes('add to cart')) return;

      // Try to grab product name from nearest card
      const card = btn.closest('article, div');
      const heading = card?.querySelector?.('h2, h3, h4, p');
      const itemName = heading?.textContent?.trim()?.slice(0, 42) || 'Item';

      setToast(`${itemName} added to cart`);
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => setToast(null), 2400);

      // Bounce header Cart button
      const allBtns = Array.from(document.querySelectorAll('header button, nav button'));
      const cartBtn = allBtns.find((b) => /cart/i.test(b.textContent || ''));
      if (cartBtn) {
        cartBtn.classList.remove('ms-cart-bounce');
        void cartBtn.offsetWidth;
        cartBtn.classList.add('ms-cart-bounce');
      }
    };

    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('click', handleClick);
      clearTimeout(toastTimer);
    };
  }, []);

  // 5. Gift Finder filtered results
  const finderResults = useMemo(() => {
    let list = occasion === 'Midnight Food' ? foodItems : catalog;

    if (occasion === 'Birthday') {
      list = catalog.filter((p) => ['Cakes', 'Flowers', 'Combos', 'Gifts'].includes(p.category));
    } else if (occasion === 'Sorry') {
      list = catalog.filter((p) => ['Sorry Gifts', 'Flowers', 'Cakes'].includes(p.category));
    } else if (occasion === 'For Him') {
      list = catalog.filter((p) => p.category === 'Men');
    } else if (occasion === 'Books') {
      list = catalog.filter((p) => p.category === 'Books');
    }

    list = list.filter((p) => {
      const price = Number(p.price || 0);
      if (!price || !(p.image || p.img)) return false;
      if (budget === 'under1000') return price <= 1000;
      if (budget === '1000to3000') return price > 1000 && price <= 3000;
      if (budget === 'above3000') return price > 3000;
      return true;
    });

    return list.slice(0, 8);
  }, [catalog, foodItems, occasion, budget]);

  return (
    <>
      {/* 1. Midnight Delivery Countdown Bar */}
      <div
        className={`relative z-40 w-full px-3 py-1.5 text-center text-[11px] sm:text-xs font-medium text-white transition-colors ${
          timer.isNightVibe
            ? 'bg-gradient-to-r from-[#161224] via-[#3b0d24] to-[#161224] border-b border-amber-300/30'
            : 'bg-gradient-to-r from-[#880e4f] via-[#c2185b] to-[#880e4f]'
        }`}
      >
        <div className="mx-auto flex max-w-container flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          {timer.isNightVibe ? (
            <span
              className="inline-flex items-center gap-1 rounded-full border border-indigo-300/25 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 px-2.5 py-0.5 shadow-inner"
              title="Midnight Delivery Active"
              aria-label="Midnight sky with moon and stars"
            >
              <svg viewBox="0 0 28 16" className="h-3.5 w-6 overflow-visible" fill="none" aria-hidden="true">
                <path
                  d="M11.5 2.2A5.8 5.8 0 1 0 16.3 11.4 4.6 4.6 0 1 1 11.5 2.2Z"
                  fill="#FDE68A"
                  className="drop-shadow-[0_0_4px_rgba(253,230,138,0.85)]"
                />
                <circle cx="19.5" cy="4" r="1.1" fill="#FEF3C7" className="animate-pulse" />
                <circle cx="24" cy="7.5" r="0.85" fill="#FDE68A" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
                <circle cx="21" cy="12" r="0.7" fill="#E0E7FF" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
                <circle cx="3.2" cy="4.8" r="0.75" fill="#E0E7FF" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
              </svg>
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1 rounded-full border border-amber-300/35 bg-gradient-to-r from-sky-500/30 via-amber-400/25 to-orange-400/30 px-2.5 py-0.5 shadow-inner"
              title="Same-Day & Midnight Delivery Open"
              aria-label="Day sky with glowing sun and cloud"
            >
              <svg viewBox="0 0 28 16" className="h-3.5 w-6 overflow-visible" fill="none" aria-hidden="true">
                <circle
                  cx="10.5"
                  cy="8"
                  r="4"
                  fill="#FDE047"
                  className="drop-shadow-[0_0_4px_rgba(253,224,71,0.9)]"
                />
                <path
                  d="M10.5 1.5V3M10.5 13V14.5M4 8H5.5M15.5 8H17M5.9 3.4L7 4.5M14 11.5L15.1 12.6M15.1 3.4L14 4.5M7 11.5L5.9 12.6"
                  stroke="#FEF08A"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                <path
                  d="M16.5 12.8h6.2a2.1 2.1 0 0 0 .3-4.18 2.8 2.8 0 0 0-5.35-.62 1.85 1.85 0 0 0-1.15 4.8Z"
                  fill="#FFFFFF"
                  fillOpacity="0.92"
                />
              </svg>
            </span>
          )}
          <span>
            {timer.mode === 'express'
              ? 'Express 12:00 AM Dhaka Delivery Open — Order within'
              : 'Order for tonight\u2019s 12:00 AM Dhaka delivery within'}
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-black/25 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-amber-200">
            {timer.hrs}h : {timer.mins}m : {timer.secs}s
          </span>
        </div>
      </div>

      {/* 4. Auto Night-Vibe Subtle Ambient Stars & Golden Glow (9 PM - 4 AM Dhaka) */}
      {timer.isNightVibe && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-30 h-28 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-amber-300/10 via-transparent to-transparent" />
          {[
            { left: '8%', top: '18%', delay: '0s' },
            { left: '22%', top: '42%', delay: '0.8s' },
            { left: '39%', top: '14%', delay: '1.6s' },
            { left: '57%', top: '34%', delay: '0.4s' },
            { left: '73%', top: '20%', delay: '1.2s' },
            { left: '89%', top: '38%', delay: '2s' },
          ].map((star, idx) => (
            <span
              key={idx}
              style={{ left: star.left, top: star.top, animationDelay: star.delay }}
              className="ms-twinkle absolute h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_8px_#fde68a]"
            />
          ))}
        </div>
      )}

      {/* 2. Live Order Social Proof Toast (Bottom-Left) */}
      {proofVisible && proof && (
        <div className="ms-slide-up fixed bottom-4 left-3 z-40 flex max-w-[270px] sm:max-w-xs items-center gap-2.5 rounded-xl border border-rose-100 bg-white/95 p-2.5 shadow-lg backdrop-blur">
          <img
            src={proof.image}
            alt={proof.name}
            className="h-11 w-11 shrink-0 rounded-lg object-cover border border-gray-100"
          />
          <div className="min-w-0 flex-1 pr-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-rose-600">
              Recent Order &bull; {proof.area}
            </p>
            <p className="truncate text-xs font-bold text-[#1e1e1e]">{proof.name}</p>
            <p className="text-[10px] text-gray-500">{proof.minsAgo} mins ago</p>
          </div>
          <button
            type="button"
            onClick={() => setProofVisible(false)}
            aria-label="Close notification"
            className="absolute right-1.5 top-1 text-xs text-gray-400 hover:text-gray-700"
          >
            &times;
          </button>
        </div>
      )}

      {/* 3. Add-to-Cart Success Toast */}
      {toast && (
        <div className="ms-slide-up fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#1e1e1e] px-4 py-2 text-xs font-semibold text-white shadow-xl">
          &#10003; {toast}
        </div>
      )}

      {/* 5. Floating Gift Finder + Pulsing WhatsApp Buttons (Bottom-Right) */}
      <div className="fixed bottom-4 right-3 sm:right-4 z-40 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => setFinderOpen(true)}
          className="flex items-center gap-1.5 rounded-full bg-[#1e1e1e] px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition  hover:bg-rose-700"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
          <span>Gift Finder</span>
        </button>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            'Hi Midnight Surprise! I want to order a gift/delivery in Dhaka.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition "
        >
          <svg viewBox="0 0 32 32" className="h-6 w-6 fill-current" aria-hidden="true">
            <path d="M16.01 3C8.83 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.69-1.72A12.95 12.95 0 0 0 16.01 29C23.18 29 29 23.18 29 16S23.18 3 16.01 3zm0 23.62c-1.99 0-3.93-.53-5.63-1.54l-.4-.24-3.97 1.02 1.06-3.87-.26-.41A10.56 10.56 0 0 1 5.38 16c0-5.86 4.77-10.63 10.63-10.63 5.86 0 10.62 4.77 10.62 10.63 0 5.86-4.76 10.62-10.62 10.62zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
          </svg>
        </a>
      </div>

      {/* 5b. Interactive Gift Finder Modal */}
      {finderOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-xs"
          onClick={() => setFinderOpen(false)}
        >
          <div
            className="flex max-h-[88dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
              <div>
                <h2 className="text-base font-bold text-[#1e1e1e]">Quick Gift Finder</h2>
                <p className="text-xs text-gray-500">Pick an occasion &amp; budget for instant picks</p>
              </div>
              <button
                type="button"
                onClick={() => setFinderOpen(false)}
                className="rounded-full p-1 text-lg leading-none text-gray-500 hover:bg-gray-100"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 border-b border-gray-100 px-4 py-3">
              <div className="flex flex-wrap gap-1.5">
                {['Birthday', 'Sorry', 'For Him', 'Books', 'Midnight Food'].map((occ) => (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => setOccasion(occ)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      occasion === occ
                        ? 'bg-[#c2185b] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-rose-50'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'any', label: 'Any Budget' },
                  { id: 'under1000', label: 'Under \u09F31,000' },
                  { id: '1000to3000', label: '\u09F31,000 - \u09F33,000' },
                  { id: 'above3000', label: '\u09F33,000+' },
                ].map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBudget(b.id)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                      budget === b.id
                        ? 'bg-[#1e1e1e] text-white'
                        : 'border border-gray-200 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 overflow-y-auto p-4">
              {finderResults.length === 0 ? (
                <p className="col-span-2 py-8 text-center text-xs text-gray-500">
                  No items found in this budget. Try &ldquo;Any Budget&rdquo;.
                </p>
              ) : (
                finderResults.map((item) => {
                  const name = item.name || item.title;
                  const price = item.price;
                  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hi Midnight Surprise! I want to order: ${name} (BDT ${price})`
                  )}`;
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-xl border border-gray-100 p-2 shadow-xs"
                    >
                      <div>
                        <img
                          src={item.image || item.img}
                          alt={name}
                          className="h-28 w-full rounded-lg object-contain bg-gray-50"
                        />
                        <p className="mt-1.5 line-clamp-2 text-xs font-semibold text-[#1e1e1e]">
                          {name}
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-[#c2185b]">
                          {'\u09F3'}{Number(price).toLocaleString()}
                        </p>
                      </div>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 block rounded-lg bg-[#25D366] py-1.5 text-center text-[11px] font-bold text-white hover:bg-[#1ebe5d]"
                      >
                        Order on WhatsApp
                      </a>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}