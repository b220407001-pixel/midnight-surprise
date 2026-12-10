import { startFlashOffer, getFlashOfferRemainingMs, formatCountdown } from '../utils/flashOffer';
import { useEffect, useMemo, useState } from 'react';
import productsData from '../data/products.json';
import foodCourtData from '../data/food-court.json';

const WHATSAPP_NUMBER = '8801814790752';
const WISHLIST_KEY = 'ms_wishlist_v1';

const CARD_THEMES = {
  gold: {
    label: 'Midnight Gold',
    bg: 'bg-gradient-to-br from-[#1a1325] via-[#2c1635] to-[#120d1a] text-amber-100 border-amber-300/40',
    accent: 'text-amber-300',
  },
  rose: {
    label: 'Romantic Rose',
    bg: 'bg-gradient-to-br from-[#fff0f3] via-[#ffe3e9] to-[#ffd6e0] text-[#4a1026] border-rose-300',
    accent: 'text-[#c2185b]',
  },
  cream: {
    label: 'Classic Cream',
    bg: 'bg-gradient-to-br from-[#fffdf7] via-[#fdf6e7] to-[#f8ecd1] text-[#2d2418] border-amber-200',
    accent: 'text-[#9a6700]',
  },
};

export function getSavedWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleWishlistItem(item) {
  const list = getSavedWishlist();
  const id = String(item.id);
  const exists = list.some((x) => String(x.id) === id);
  const next = exists
    ? list.filter((x) => String(x.id) !== id)
    : [
        {
          id: item.id,
          name: item.name || item.title || 'Gift Item',
          price: item.price || 0,
          image: item.image || item.img || '',
          category: item.category || 'Gift',
        },
        ...list,
      ];
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
  } catch {}
  window.dispatchEvent(new CustomEvent('ms-wishlist-updated', { detail: next }));
  return !exists;
}

export default function MidnightExtras() {
  // 1. Live Search Dropdown state
  const [searchText, setSearchText] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchRect, setSearchRect] = useState(null);

  // 2. Wishlist Drawer state
  const [wishlist, setWishlist] = useState(() => getSavedWishlist());
  const [wishlistOpen, setWishlistOpen] = useState(false);

  // 3. Live Gift Card Preview state
  const [cardOpen, setCardOpen] = useState(false);
  const [cardTheme, setCardTheme] = useState('gold');
  const [cardTo, setCardTo] = useState('');
  const [cardMsg, setCardMsg] = useState('Wishing you a magical midnight surprise filled with joy!');
  const [cardFrom, setCardFrom] = useState('');
  const [cardCopied, setCardCopied] = useState(false);

  // 4. Tap-to-Reveal Offer state
  const [offerOpen, setOfferOpen] = useState(false);
  const [offerRevealed, setOfferRevealed] = useState(false);
  const [offerCopied, setOfferCopied] = useState(false);

  const allItems = useMemo(() => {
    const main = Array.isArray(productsData) ? productsData : (productsData.products || []);
    const food = Array.isArray(foodCourtData) ? foodCourtData : [];
    return [...main, ...food].filter((p) => (p.name || p.title) && (p.image || p.img));
  }, []);

  // Sync wishlist across components
  useEffect(() => {
    const onUpdate = (e) => {
      setWishlist(Array.isArray(e.detail) ? e.detail : getSavedWishlist());
    };
    window.addEventListener('ms-wishlist-updated', onUpdate);
    window.addEventListener('storage', onUpdate);
    return () => {
      window.removeEventListener('ms-wishlist-updated', onUpdate);
      window.removeEventListener('storage', onUpdate);
    };
  }, []);

  // Hook into existing Header search input for Live Dropdown
  useEffect(() => {
    const getInput = () =>
      document.querySelector('header input[type="search"], header input[type="text"], header input');

    const syncRect = () => {
      const el = getInput();
      if (!el) return;
      const r = el.getBoundingClientRect();
      setSearchRect({ left: r.left, top: r.bottom + 6, width: r.width });
    };

    const onInput = (e) => {
      const el = getInput();
      if (e.target !== el) return;
      const val = e.target.value || '';
      setSearchText(val);
      if (val.trim().length >= 2) {
        syncRect();
        setSearchOpen(true);
      } else {
        setSearchOpen(false);
      }
    };

    const onFocus = (e) => {
      const el = getInput();
      if (e.target !== el) return;
      if ((e.target.value || '').trim().length >= 2) {
        syncRect();
        setSearchOpen(true);
      }
    };

    const onClickOutside = (e) => {
      const el = getInput();
      if (e.target === el) return;
      if (e.target?.closest?.('[data-ms-live-search]')) return;
      setSearchOpen(false);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };

    document.addEventListener('input', onInput, true);
    document.addEventListener('focus', onFocus, true);
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', syncRect);

    return () => {
      document.removeEventListener('input', onInput, true);
      document.removeEventListener('focus', onFocus, true);
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', syncRect);
    };
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (q.length < 2) return [];
    return allItems
      .filter((p) => {
        const hay = `${p.name || p.title || ''} ${p.category || ''} ${p.restaurantLabel || ''}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 6);
  }, [allItems, searchText]);

  const theme = CARD_THEMES[cardTheme];

  const formattedCardText = `Gift Card Note (${theme.label}):\nTo: ${cardTo || 'Someone Special'}\nMessage: ${cardMsg}\nFrom: ${cardFrom || 'With Love'}`;

  const handleCopyCard = () => {
    navigator.clipboard?.writeText(formattedCardText);
    setCardCopied(true);
    setTimeout(() => setCardCopied(false), 2000);
  };

  const [flashRemainingMs, setFlashRemainingMs] = useState(() => getFlashOfferRemainingMs());

  useEffect(() => {
    const sync = () => setFlashRemainingMs(getFlashOfferRemainingMs());
    const id = setInterval(sync, 1000);
    window.addEventListener('ms-flash-offer-updated', sync);
    return () => {
      clearInterval(id);
      window.removeEventListener('ms-flash-offer-updated', sync);
    };
  }, []);

  const handleCopyOffer = () => {
    navigator.clipboard?.writeText('MIDNIGHT10');
    setOfferCopied(true);
    setTimeout(() => setOfferCopied(false), 2000);
  };

  return (
    <>
      {/* 1. Instant Search Preview Dropdown */}
      {searchOpen && searchRect && searchMatches.length > 0 && (
        <div
          data-ms-live-search="true"
          style={{
            position: 'fixed',
            top: `${searchRect.top}px`,
            left: `${Math.max(8, searchRect.left)}px`,
            width: `${Math.min(searchRect.width, window.innerWidth - 16)}px`,
          }}
          className="z-50 max-h-80 overflow-y-auto rounded-2xl border border-rose-100 bg-white p-2 shadow-2xl"
        >
          <div className="mb-1 flex items-center justify-between px-2 py-1 text-[11px] font-semibold text-gray-400">
            <span>Instant Matches ({searchMatches.length})</span>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="text-gray-400 hover:text-gray-700"
            >
              Close &times;
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {searchMatches.map((item) => {
              const name = item.name || item.title;
              const price = item.price;
              const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `Hi Midnight Surprise! I want to order: ${name} (BDT ${price})`
              )}`;
              return (
                <div
                  key={`${item.id}-${name}`}
                  className="flex items-center gap-2.5 rounded-xl p-2 hover:bg-rose-50/60"
                >
                  <img
                    src={item.image || item.img}
                    alt={name}
                    className="h-11 w-11 shrink-0 rounded-lg border border-gray-100 bg-white object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[#1e1e1e]">{name}</p>
                    <p className="text-[11px] font-bold text-[#c2185b]">
                      {'\u09F3'}{Number(price || 0).toLocaleString()}
                      {item.category ? (
                        <span className="ml-1.5 font-normal text-gray-400">&bull; {item.category}</span>
                      ) : null}
                    </p>
                  </div>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-lg bg-[#25D366] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1ebe5d]"
                  >
                    Order
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2 & 3. Floating Wishlist + Gift Card Buttons (Right Side, above Gift Finder) */}
      <div className="fixed bottom-32 right-3 sm:right-4 z-40 flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={() => setWishlistOpen(true)}
          className="flex items-center gap-1.5 rounded-full border border-rose-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#c2185b] shadow-md backdrop-blur transition  hover:bg-rose-50"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
          <span>Saved ({wishlist.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setCardOpen(true)}
          className="flex items-center gap-1.5 rounded-full border border-amber-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1e1e1e] shadow-md backdrop-blur transition  hover:bg-amber-50"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
          <span>Gift Card</span>
        </button>
      </div>

      {/* 4. Tap-to-Reveal Midnight Surprise Offer Button (Bottom-Left) */}
      <button
        type="button"
        onClick={() => setOfferOpen(true)}
        aria-label="Reveal Midnight Surprise Offer"
        className="fixed bottom-20 left-3 z-40 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#880e4f] to-[#c2185b] px-3 py-2 text-xs font-bold text-white shadow-lg transition "
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" /></svg>
        <span className="hidden sm:inline">Tap for Offer</span>
      </button>

      {/* Wishlist Drawer Modal */}
      {wishlistOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
          onClick={() => setWishlistOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3.5">
              <h2 className="text-base font-bold text-[#1e1e1e]">
                Saved Gifts ({wishlist.length})
              </h2>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="rounded-full p-1 text-lg leading-none text-gray-500 hover:bg-gray-100"
              >
                &times;
              </button>
            </div>

            <div className="flex-1 space-y-2.5 overflow-y-auto p-4">
              {wishlist.length === 0 ? (
                <div className="py-12 text-center text-xs text-gray-500">
                  <p className="text-2xl mb-2">&#129293;</p>
                  <p className="font-semibold text-gray-700">No saved gifts yet</p>
                  <p className="mt-1">Tap the heart icon on any product to save it here.</p>
                </div>
              ) : (
                wishlist.map((item) => {
                  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hi Midnight Surprise! I want to order my saved item: ${item.name} (BDT ${item.price})`
                  )}`;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-xl border border-gray-100 p-2.5 shadow-xs"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 shrink-0 rounded-lg bg-gray-50 object-contain"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-xs font-semibold text-[#1e1e1e]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-[#c2185b]">
                          {'\u09F3'}{Number(item.price || 0).toLocaleString()}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md bg-[#25D366] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-[#1ebe5d]"
                          >
                            Order
                          </a>
                          <button
                            type="button"
                            onClick={() => toggleWishlistItem(item)}
                            className="text-[10px] font-medium text-gray-400 hover:text-rose-600"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Live Gift Card Preview Modal */}
      {cardOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs"
          onClick={() => setCardOpen(false)}
        >
          <div
            className="flex max-h-[90dvh] w-full max-w-md flex-col overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#1e1e1e]">Live Gift Card Preview</h2>
                <p className="text-xs text-gray-500">Write a note &amp; send it with your Dhaka gift</p>
              </div>
              <button
                type="button"
                onClick={() => setCardOpen(false)}
                className="rounded-full p-1 text-lg leading-none text-gray-500 hover:bg-gray-100"
              >
                &times;
              </button>
            </div>

            {/* Theme selector */}
            <div className="mb-3 flex gap-1.5">
              {Object.entries(CARD_THEMES).map(([key, t]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCardTheme(key)}
                  className={`flex-1 rounded-lg py-1.5 text-[11px] font-semibold transition ${
                    cardTheme === key
                      ? 'bg-[#1e1e1e] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Live Card Preview */}
            <div className={`mb-3 rounded-2xl border p-5 text-center shadow-inner ${theme.bg}`}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${theme.accent}`}>
                Midnight Surprise
              </p>
              <p className="mt-2 text-xs font-medium opacity-80">
                Dear {cardTo || 'Someone Special'},
              </p>
              <p className="my-3 font-serif text-sm italic leading-relaxed">
                &ldquo;{cardMsg || 'Your custom wish will appear here...'}&rdquo;
              </p>
              <p className="text-xs font-semibold opacity-90">
                &mdash; {cardFrom || 'With Love'}
              </p>
            </div>

            {/* Inputs */}
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={cardTo}
                  onChange={(e) => setCardTo(e.target.value)}
                  placeholder="To (e.g., Ayesha)"
                  className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs focus:border-rose-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={cardFrom}
                  onChange={(e) => setCardFrom(e.target.value)}
                  placeholder="From (Your name)"
                  className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs focus:border-rose-400 focus:outline-none"
                />
              </div>
              <textarea
                rows={3}
                value={cardMsg}
                onChange={(e) => setCardMsg(e.target.value)}
                placeholder="Write your wish..."
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs focus:border-rose-400 focus:outline-none"
              />
            </div>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={handleCopyCard}
                className="flex-1 rounded-xl border border-gray-200 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                {cardCopied ? 'Copied!' : 'Copy Note'}
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hi Midnight Surprise! Please attach this ${formattedCardText}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl bg-[#25D366] py-2 text-center text-xs font-bold text-white hover:bg-[#1ebe5d]"
              >
                Send on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tap-to-Reveal Midnight Surprise Offer Modal */}
      {offerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setOfferOpen(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl bg-gradient-to-b from-[#1e1228] to-[#361028] p-5 text-center text-white shadow-2xl border border-amber-300/30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setOfferOpen(false)}
                className="text-lg leading-none text-white/60 hover:text-white"
              >
                &times;
              </button>
            </div>

            {!offerRevealed ? (
              <div className="py-3">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400/20 text-4xl">
                  &#127873;
                </div>
                <h3 className="text-lg font-bold text-amber-200">Midnight Surprise!</h3>
                <p className="mt-1 text-xs text-white/80">
                  Tap the gift below to unlock your exclusive Dhaka delivery perk.
                </p>
                <button
                  type="button"
                  onClick={() => { startFlashOffer(); setFlashRemainingMs(getFlashOfferRemainingMs()); setOfferRevealed(true); }}
                  className="mt-4 w-full rounded-xl bg-amber-400 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1e1228] shadow-lg transition hover:bg-amber-300"
                >
                  Tap to Reveal
                </button>
              </div>
            ) : (
              <div className="py-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                  15-Minute Flash Offer Unlocked!
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-white">FREE Delivery + 2% Extra OFF</h3>
                <p className="mt-1 text-xs text-white/80">
                  Order within 15 minutes and both Free Delivery &amp; 2% Extra Discount will be auto-applied at checkout.
                </p>
                <div className="my-3 rounded-xl border border-dashed border-amber-300/60 bg-black/30 py-2.5">
                  <div className="text-[10px] uppercase tracking-widest text-white/70">Offer expires in</div>
                  <div className="font-mono text-xl font-extrabold tracking-widest text-amber-300">
                    {flashRemainingMs > 0 ? formatCountdown(flashRemainingMs) : '00:00'}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      startFlashOffer();
                      setFlashRemainingMs(getFlashOfferRemainingMs());
                      setOfferOpen(false);
                    }}
                    className="flex-1 rounded-xl bg-[#25D366] py-2.5 text-xs font-bold text-white hover:bg-[#1ebe5d]"
                  >
                    Activate &amp; Shop Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}