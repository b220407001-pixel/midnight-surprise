import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import productsData from '../data/products.json';
import ProductCard from './ProductCard';

const TABS = [
  { id: 'all', label: 'All Cards' },
  { id: 'us', label: 'US ($)' },
  { id: 'uk', label: 'UK (£)' },
  { id: 'in', label: 'India (₹)' },
  { id: 'ai', label: 'AI & Subscriptions' },
];

export default function GiftCardsView({ searchQuery = '', onSelectProduct, onAddToCart }) {
  const [region, setRegion] = useState('all');
  const allCards = useMemo(() => productsData.filter((p) => p.category === 'Gift Cards'), []);
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCards.filter((c) => {
      const hay = `${c.name} ${c.description || ''}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (region === 'us') return /\(us|\bus\b|\$/i.test(c.name) && !/claude|gemini|chatgpt|canva/i.test(c.name);
      if (region === 'uk') return /\(uk\)|£|gbp/i.test(c.name);
      if (region === 'in') return /\(india\)|₹|inr/i.test(c.name);
      if (region === 'ai') return /claude|gemini|chatgpt|canva|netflix|spotify/i.test(c.name);
      return true;
    });
  }, [allCards, region, searchQuery]);

  return (
    <section id="gift-cards" className="mx-auto max-w-container px-4 py-8 md:py-12">
      <div className="mb-6 rounded-lg border border-borderLight bg-rich px-6 py-7 text-white">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
          <Sparkles className="h-3.5 w-3.5" /> Instant Digital Delivery &middot; 5–15 Mins &middot; 0 BDT Fee
        </span>
        <h1 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">Digital Gift Cards</h1>
        <p className="mt-1.5 max-w-2xl text-xs text-white/80 sm:text-sm">
          Steam, Apple, PlayStation, Amazon, Google Play, GTA, ChatGPT Plus, Claude Pro &amp; Gemini AI Pro across US, UK &amp; India.
        </p>
      </div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button key={t.id} type="button" onClick={() => setRegion(t.id)}
              className={`rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${region === t.id ? 'border-brand bg-brand text-white' : 'border-borderLight bg-white text-rich hover:border-rich'}`}>
              {t.label}
            </button>
          ))}
        </div>
        <p className="text-xs font-medium text-muted">Showing {filtered.length} of {allCards.length} cards</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {filtered.map((card) => (
          <ProductCard key={card.id} product={card} onSelect={onSelectProduct} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}