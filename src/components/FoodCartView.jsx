import { useMemo, useState } from 'react';
import foodCourtProducts from '../data/food-court.json';
import ProductCard from './ProductCard';

function getMainCategory(product) {
  const text = `${product.name || ''} ${product.restaurantLabel || ''} ${(product.restaurantNames || []).join(' ')}`.toLowerCase();

  if (/\b(aci|pran|teer|rupchanda|ispahani|puffed rice|muri|rice|oil|dal|atta|flour|sugar|salt|tea|milk|egg|grocery|masala|spice|shwapno|chaldal|supermarket|pure|soybean|mustard)\b/.test(text)) {
    return 'Groceries & Daily';
  }
  if (/\b(biryani|kacchi|tehari|khichuri|polao|kabab|kebab|tandoori|naan|bhorta|curry|sultan|fakruddin|haji|nanna|star kabab|roast|rezala|beef|mutton|halim|haleem)\b/.test(text)) {
    return 'Biryani & Desi';
  }
  if (/\b(pizza|domino|burger|kfc|bfc|cfc|fried chicken|sandwich|shawarma|pasta|wings|platter|fish market|manhattan|chillox|takeout|madchef|sub|wrap|taco|fries|nugget|steak|chowmein|noodle|fried rice|set menu)\b/.test(text)) {
    return 'Fast Food & Platters';
  }
  if (/\b(sweet|mithai|mishti|rosogolla|rasmalai|doi|cake|pastry|donut|ice cream|chocolate|dessert|brownie|cookie|bakery|coopers|well food|khazana|banoful|tastebud|crimson|muffin|cupcake)\b/.test(text)) {
    return 'Sweets & Bakery';
  }
  if (/\b(coffee|latte|shake|juice|smoothie|drink|coke|pepsi|chips|biscuit|chanachur|nuts|dry fruit|dates|khejur|snack|combo|dala|daala|iftar)\b/.test(text)) {
    return 'Snacks & Drinks';
  }
  return 'Other Food';
}

const MAIN_CAT_ORDER = [
  'All',
  'Fast Food & Platters',
  'Biryani & Desi',
  'Groceries & Daily',
  'Sweets & Bakery',
  'Snacks & Drinks',
  'Other Food'
];

export default function FoodCartView({ searchQuery, onSelectProduct, onAddToCart }) {
  const [selectedMainCat, setSelectedMainCat] = useState('All');
  const [selectedSubCat, setSelectedSubCat] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const enrichedProducts = useMemo(() => {
    return foodCourtProducts.map((product) => {
      const restaurants = Array.isArray(product.restaurantNames) && product.restaurantNames.length
        ? product.restaurantNames
        : [product.restaurantLabel || 'General'];
      return {
        ...product,
        mainCategory: getMainCategory(product),
        subCategories: restaurants.map((name) => String(name).trim()),
      };
    });
  }, []);

  const mainCategories = useMemo(() => {
    const counts = { All: enrichedProducts.length };
    for (const p of enrichedProducts) {
      counts[p.mainCategory] = (counts[p.mainCategory] || 0) + 1;
    }
    return MAIN_CAT_ORDER
      .filter((c) => c === 'All' || (counts[c] || 0) > 0)
      .map((name) => ({ name, count: counts[name] || 0 }));
  }, [enrichedProducts]);

  const subCategories = useMemo(() => {
    const base = selectedMainCat === 'All'
      ? enrichedProducts
      : enrichedProducts.filter((p) => p.mainCategory === selectedMainCat);

    const counts = {};
    for (const p of base) {
      for (const subCategory of p.subCategories) {
        counts[subCategory] = (counts[subCategory] || 0) + 1;
      }
    }

    const sortedSubs = Object.entries(counts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));

    return [{ name: 'All', count: base.length }, ...sortedSubs];
  }, [enrichedProducts, selectedMainCat]);

  const handleMainCatClick = (cat) => {
    setSelectedMainCat(cat);
    setSelectedSubCat('All');
  };

  const filteredProducts = useMemo(() => {
    const q = (searchQuery || '').trim().toLowerCase();

    let list = enrichedProducts.filter((product) => {
      if (selectedMainCat !== 'All' && product.mainCategory !== selectedMainCat) return false;
      if (selectedSubCat !== 'All' && !product.subCategories.includes(selectedSubCat)) return false;
      if (!q) return true;

      const haystack = `${product.name || ''} ${product.subCategories.join(' ')} ${product.mainCategory} ${product.description || ''}`.toLowerCase();
      return haystack.includes(q);
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    }

    return list;
  }, [enrichedProducts, selectedMainCat, selectedSubCat, searchQuery, sortBy]);

  return (
    <section id="food-cart" className="mx-auto max-w-container px-3 py-5 sm:px-4 md:py-10">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="mt-1 text-2xl md:text-3xl font-bold text-[#1e1e1e]">Food Cart</h1>
          <p className="mt-1 text-sm text-muted">
            Showing {filteredProducts.length} of {foodCourtProducts.length} food items
          </p>
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-[#444]">
          <span>Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort Food Cart items"
            className="rounded-lg border border-borderLight bg-white px-3 py-1.5 text-xs font-medium text-[#222] focus:border-brand focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </label>
      </div>

      {/* Main Category Pills */}
      <div className="mb-3 flex flex-nowrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible">
        {mainCategories.map((cat) => {
          const active = selectedMainCat === cat.name;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => handleMainCatClick(cat.name)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-brand text-white shadow-sm'
                  : 'border border-borderLight bg-white text-[#333] hover:border-brand/40 hover:text-brand'
              }`}
            >
              {cat.name} <span className={active ? 'opacity-90' : 'text-muted'}>({cat.count})</span>
            </button>
          );
        })}
      </div>

      {/* Sub-Category (Restaurant / Brand) Pills */}
      {subCategories.length > 2 && (
        <div className="mb-5 flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-borderLight/60 pt-3 pb-1 sm:mb-6 sm:flex-wrap sm:overflow-visible">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-muted">
            Sub-category:
          </span>
          {subCategories.map((sub) => {
            const active = selectedSubCat === sub.name;
            return (
              <button
                key={sub.name}
                type="button"
                onClick={() => setSelectedSubCat(sub.name)}
                className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? 'bg-[#1e1e1e] text-white'
                    : 'bg-surfaceSoft text-[#444] hover:bg-rose-50 hover:text-brand'
                }`}
              >
                {sub.name} ({sub.count})
              </button>
            );
          })}
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-base font-semibold text-[#333333]">No Food Cart items matched your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-6">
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
