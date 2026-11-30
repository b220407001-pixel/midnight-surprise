import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import ProductCard from './ProductCard';

const SHELF_INITIAL = 5;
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
      <div className="mt-1 space-y-1.5">
        {shelfCats.map((cat) => {
          const catItems = products.filter((p) => p.category === cat);
          if (catItems.length === 0) return null;
          const shown = shelfCounts[cat] || SHELF_INITIAL;
          const visibleItems = catItems.slice(0, shown);
          const remaining = catItems.length - visibleItems.length;

          return (
            <div key={cat} className="space-y-1.5">
              <div className="flex items-center justify-between border-b border-borderLight pb-1">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-lg font-bold text-rich sm:text-xl">{cat}</h3>
                  <span className="text-xs font-semibold text-muted">({catItems.length})</span>
                </div>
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

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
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
                <div className="pt-0.5 text-center">
                  <button
                    type="button"
                    onClick={() =>
                      setShelfCounts((prev) => ({
                        ...prev,
                        [cat]: (prev[cat] || SHELF_INITIAL) + SHELF_STEP,
                      }))
                    }
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-brand/35 bg-white px-5 text-xs font-bold uppercase tracking-wider text-brand shadow-sm transition-colors hover:bg-brand hover:text-white"
                  >
                    <span>Load More {cat} ({remaining} left)</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  const visibleItems = products.slice(0, visibleCount);
  const remaining = products.length - visibleItems.length;

  return (
    <div className="mt-2">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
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
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + GRID_STEP)}
            className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-brand bg-white px-6 text-xs font-bold uppercase tracking-wider text-brand shadow-sm transition-colors hover:bg-brand hover:text-white"
          >
            <span>Load More ({remaining} more)</span>
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}