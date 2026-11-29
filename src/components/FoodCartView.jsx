import { useMemo, useState } from 'react';
import foodCourtProducts from '../data/food-court.json';
import ProductCard from './ProductCard';

const OTHER_RESTAURANT = 'Other / Not specified';

export default function FoodCartView({ searchQuery, onSelectProduct, onAddToCart }) {
  const [sortBy, setSortBy] = useState('featured');
  const [activeRestaurant, setActiveRestaurant] = useState('all');

  const restaurantOptions = useMemo(() => {
    const counts = new Map();
    for (const product of foodCourtProducts) {
      const restaurants = product.restaurantNames?.length
        ? product.restaurantNames
        : [OTHER_RESTAURANT];
      for (const restaurant of restaurants) {
        counts.set(restaurant, (counts.get(restaurant) || 0) + 1);
      }
    }
    return [...counts.entries()].sort(([a], [b]) => {
      if (a === OTHER_RESTAURANT) return 1;
      if (b === OTHER_RESTAURANT) return -1;
      return a.localeCompare(b);
    });
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = foodCourtProducts.filter((product) => (
      (activeRestaurant === 'all' || (
        product.restaurantNames?.length
          ? product.restaurantNames.includes(activeRestaurant)
          : activeRestaurant === OTHER_RESTAURANT
      )) && (
        !query ||
        product.name.toLowerCase().includes(query) ||
        String(product.description || '').toLowerCase().includes(query)
      )
    ));

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [activeRestaurant, searchQuery, sortBy]);

  return (
    <section id="food-cart" className="mx-auto max-w-container px-4 py-10 md:py-14">
      <div className="mb-6 flex flex-col gap-4 border-b border-borderLight pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Separate menu</p>
          <h1 className="mt-1 text-3xl font-bold text-[#1e1e1e]">Food Cart</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Explore restaurant meals, snacks and treats. These items are kept separate from the main gift catalog.
          </p>
          <p className="mt-2 text-xs text-muted" aria-live="polite">
            Showing {filteredProducts.length} of {foodCourtProducts.length} food items
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-semibold text-rich">
            <span>Browse by restaurant</span>
            <select
              value={activeRestaurant}
              onChange={(event) => setActiveRestaurant(event.target.value)}
              aria-label="Browse Food Cart by restaurant"
              className="h-10 max-w-[210px] border border-borderLight bg-white px-3 text-xs font-semibold text-rich focus:border-brand focus:outline-none"
            >
              <option value="all">All restaurants ({foodCourtProducts.length})</option>
              {restaurantOptions.map(([restaurant, count]) => (
                <option key={restaurant} value={restaurant}>
                  {restaurant} ({count})
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-xs font-semibold text-rich">
            <span>Sort</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort Food Cart items"
              className="h-10 border border-borderLight bg-white px-3 text-xs font-semibold text-rich focus:border-brand focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-base font-semibold text-[#333333]">No Food Cart items matched your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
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
