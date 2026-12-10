import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import ProductCard from './ProductCard';

const SHELF_INITIAL = 5;
const getShelfInitial = (cat) => (cat === 'Gifts' ? 15 : SHELF_INITIAL);
const SHELF_STEP = 10;
const GRID_INITIAL = 10;
const GRID_STEP = 10;

export default function CatalogShelfGrid({
  products,
  categories,
  activeCategory,
  searchQuery,
  activeBudget,
  onCategorySelect,
  onSelectProduct,
  onAddToCart,
}) {
  const [visibleCount, setVisibleCount] = useState(GRID_INITIAL);
  const [shelfCounts, setShelfCounts] = useState({});

  useEffect(() => {
    setVisibleCount(GRID_INITIAL);
  }, [activeCategory, searchQuery, activeBudget]);

  const isCategoricalHome =
    activeCategory === 'All' &&
    !searchQuery.trim() &&
    (!activeBudget || activeBudget === 'All Budgets');

  if (isCategoricalHome) {
    const shelfCats = categories.filter((c) => c !== 'All');
    return (
      <div className="mt-1 space-y-2.5">
        {shelfCats.map((cat) => {
          const catItems = products.filter((p) => p.category === cat);
          if (catItems.length === 0) return null;
          const shown = shelfCounts[cat] || getShelfInitial(cat);
          const visibleItems = catItems.slice(0, shown);
          const remaining = catItems.length - visibleItems.length;

          return (
            <div key={cat} className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderLight/70 pb-1">
                <div className="flex items-baseline gap-1.5">
                  <h3 className="text-base font-bold text-rich sm:text-lg">{cat}</h3>
                  <span className="text-xs font-semibold text-muted">({catItems.length})</span>
                </div>

                <div className="flex items-center gap-2">
                  {remaining > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setShelfCounts((prev) => ({
                          ...prev,
                          [cat]: (prev[cat] || getShelfInitial(cat)) + SHELF_STEP,
                        }))
                      }
                      className="inline-flex h-6 items-center gap-1 rounded-full border border-gray-300/60 bg-transparent px-2.5 text-[11px] font-semibold uppercase tracking-wide text-gray-400 transition-colors hover:border-gray-400 hover:bg-gray-100/60 hover:text-gray-600"
                    >
                      <span>Load More ({remaining})</span>
                      <ChevronDown className="h-3 w-3" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      onCategorySelect(cat);
                      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand transition-colors hover:text-rich"
                  >
                    <span>View All</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {visibleItems.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={onSelectProduct}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const visibleItems = products.slice(0, visibleCount);
  const remaining = products.length - visibleItems.length;

  return (
    <div className="mt-1">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {visibleItems.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={onSelectProduct}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {remaining > 0 && (
        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + GRID_STEP)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-gray-300/70 bg-transparent px-4 text-xs font-semibold uppercase tracking-wider text-gray-500 transition-colors hover:border-gray-400 hover:bg-gray-100/60 hover:text-gray-700"
          >
            <span>Load More ({remaining} more)</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}