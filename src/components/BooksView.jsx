import { useMemo, useState } from 'react';
import ProductCard from './ProductCard';

const isBengali = (text = '') => /[\u0980-\u09FF]/.test(text);

export default function BooksView({
  products = [],
  searchQuery = '',
  onSelectProduct,
  onAddToCart,
  onBackToCatalog,
}) {
  const [langTab, setLangTab] = useState('all');

  const counts = useMemo(() => {
    const bangla = products.filter((p) => isBengali(p.name)).length;
    return {
      all: products.length,
      english: products.length - bangla,
      bangla,
    };
  }, [products]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const bn = isBengali(p.name);
      const matchLang =
        langTab === 'all' ||
        (langTab === 'bangla' && bn) ||
        (langTab === 'english' && !bn);
      const matchQuery =
        !q ||
        (p.name || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q);
      return matchLang && matchQuery;
    });
  }, [products, langTab, searchQuery]);

  return (
    <section className="mx-auto max-w-container px-4 py-6 md:py-8">
      <div className="mb-6 rounded-2xl bg-gradient-to-r from-[#5a0b2c] via-[#7c103c] to-[#9c1248] p-5 text-white shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
              Curated Book Collection
            </span>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Books</h1>
            <p className="mt-1 text-xs text-white/85 sm:text-sm">
              Top English bestsellers &amp; Humayun Ahmed Bengali classics — delivered across Dhaka.
            </p>
          </div>
          {onBackToCatalog && (
            <button
              type="button"
              onClick={onBackToCatalog}
              className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              &larr; Back to All Gifts
            </button>
          )}
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-borderLight pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: `All Books (${counts.all})` },
            { id: 'english', label: `English (${counts.english})` },
            { id: 'bangla', label: `হুমায়ূন আহমেদ (${counts.bangla})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setLangTab(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                langTab === tab.id
                  ? 'bg-brand text-white'
                  : 'border border-borderLight bg-white text-rich hover:border-brand hover:text-brand'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted">
          Showing {filtered.length} of {products.length} books
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-sm font-semibold text-[#333333]">No books found matching your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
