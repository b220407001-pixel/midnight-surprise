import { useMemo, useState } from 'react';
import productsData from './data/products.json';
import FoodCartView from './components/FoodCartView';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import FacebookFeed from './components/FacebookFeed';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import BrandSections from './components/BrandSections';
import FounderSection from './components/FounderSection';
import ErrorBoundary from './components/ErrorBoundary';
import WelcomePopup from './components/WelcomePopup';
import { CATEGORIES } from './utils/whatsapp';
import AbroadFaqSection from './components/AbroadFaqSection';

const OCCASION_FILTERS = [
  'All', 'Birthday', 'Anniversary', 'Cake', 'Flowers', 'Gift Box / Combo',
  'Chocolates', 'Luxurious Gifts', 'Gift for Her', 'Gift for Him',
  'Sorry Gifts', 'Event Decoration', 'Same Day Delivery',
];
const BUDGET_FILTERS = ['All Budgets', 'Under ৳1,000', '৳1,000 – ৳2,000', '৳2,000+'];

function getNumericPrice(price) {
  if (typeof price === 'number') return Number.isFinite(price) ? price : null;
  if (typeof price !== 'string') return null;
  const numeric = Number(price.replace(/[৳,\s]/g, '').match(/-?\d+(?:\.\d+)?/)?.[0]);
  return Number.isFinite(numeric) ? numeric : null;
}

function matchesOccasion(product, occasion) {
  if (occasion === 'All') return true;
  const name = String(product.name || '').toLowerCase();
  const category = String(product.category || '').toLowerCase();
  const description = String(product.description || '').toLowerCase();
  const text = `${name} ${category} ${description} ${(product.tags || []).join(' ')}`;

  if (occasion === 'Birthday' || occasion === 'Anniversary') return text.includes(occasion.toLowerCase());
  if (occasion === 'Cake') return category.includes('cake') || /\bcakes?\b/.test(text);
  if (occasion === 'Flowers') return category.includes('flower') || /\bflowers?\b|\brose(?:s)?\b|\bbouquets?\b|\blilies\b|\blily\b/.test(text);
  if (occasion === 'Gift Box / Combo') return category.includes('combo') || /gift box|gift hamper|hamper|gift combo|gift set|\bcombos?\b/.test(text);
  if (occasion === 'Chocolates') return /\b(chocolates?|choco|kitkat)\b/.test(text);
  if (occasion === 'Luxurious Gifts') return /\b(luxury|luxurious|premium|vip|exclusive)\b/.test(text);
  if (occasion === 'Gift for Her') return /\b(for her|women|woman|saree|sharee|girlfriend|wife|lady|ladies|girl|mother|mom)\b/.test(text);
  if (occasion === 'Gift for Him') return /\b(for him|men|man|grooming|boyfriend|husband|gentleman|male)\b/.test(text);
  if (occasion === 'Sorry Gifts') return /\b(sorry|apology|apologize)\b/.test(name);
  if (occasion === 'Event Decoration') return category.includes('balloon') || /\bdecor(?:ation)?\b/.test(name);
  if (occasion === 'Same Day Delivery') return /\b(express|same[- ]day)\b/.test(`${name} ${description}`);
  return true;
}

export default function App() {
  const [activeView, setActiveView] = useState('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const [foodSearchQuery, setFoodSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeOccasion, setActiveOccasion] = useState('All');
  const [activeBudget, setActiveBudget] = useState('All Budgets');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts = { All: productsData.length };
    for (const cat of CATEGORIES) {
      if (cat !== 'All') {
        counts[cat] = productsData.filter((p) => p.category === cat).length;
      }
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = productsData.filter((p) => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory;
      const matchQuery =
        !q ||
        String(p.name || '').toLowerCase().includes(q) ||
        String(p.description || '').toLowerCase().includes(q) ||
        String(p.category || '').toLowerCase().includes(q);
      const matchOccasion = matchesOccasion(p, activeOccasion);
      const price = getNumericPrice(p.price ?? p.priceText);
      const matchBudget =
        activeBudget === 'All Budgets' ||
        (price !== null && (
          (activeBudget === 'Under ৳1,000' && price < 1000) ||
          (activeBudget === '৳1,000 – ৳2,000' && price >= 1000 && price <= 2000) ||
          (activeBudget === '৳2,000+' && price > 2000)
        ));
      return matchCat && matchQuery && matchOccasion && matchBudget;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => (a.price ?? 9999999) - (b.price ?? 9999999));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    } else if (sortBy === 'discount') {
      list = [...list].sort((a, b) => {
        const da = a.originalPrice && a.price ? a.originalPrice - a.price : 0;
        const db = b.originalPrice && b.price ? b.originalPrice - b.price : 0;
        return db - da;
      });
    }
    return list;
  }, [searchQuery, activeCategory, activeOccasion, activeBudget, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setActiveOccasion('All');
    setActiveBudget('All Budgets');
  };

  const handleAddToCart = (product, qty = 1, selectedAddOns = []) => {
    const addonPrice = selectedAddOns.reduce((sum, addon) => sum + (Number(addon.price) || 0), 0);
    const cartItemId = selectedAddOns.length
      ? `${product.id}::${selectedAddOns.map((addon) => addon.id).sort().join('-')}`
      : product.id;
    const cartProduct = {
      ...product,
      id: cartItemId,
      price: (Number(product.price) || 0) + addonPrice,
      selectedAddOns,
    };
    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...cartProduct, qty }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
      );
    }
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSelectProduct = (product) => {
    window.fbq?.('track', 'ViewContent', {
      content_name: product.name,
      value: Number(product.price) || 0,
      currency: 'BDT',
    });
    setSelectedProduct(product);
  };

  const handleOpenCheckout = () => {
    const value = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * item.qty, 0);
    window.fbq?.('track', 'InitiateCheckout', { value, currency: 'BDT' });
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Header
        searchQuery={activeView === 'food-cart' ? foodSearchQuery : searchQuery}
        onSearchChange={activeView === 'food-cart' ? setFoodSearchQuery : setSearchQuery}
        activeCategory={activeCategory}
        onCategorySelect={setActiveCategory}
        activeView={activeView}
        onCatalogSelect={() => setActiveView('catalog')}
        onFoodCartSelect={() => setActiveView('food-cart')}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        categoryCounts={categoryCounts}
      />

      <WelcomePopup productCount={productsData.length} />

      <main className="flex-1">
        {activeView === 'food-cart' ? (
          <FoodCartView
            searchQuery={foodSearchQuery}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <>
        <Hero productCount={productsData.length} />

        <TrustBar />

        <FounderSection productCount={productsData.length} />

        {/* Shop / Catalog Section */}
        <section id="shop" className="mx-auto max-w-container px-4 py-12 md:py-16">
          <div className="mb-5 space-y-4">
            <label className="block">
              <span className="sr-only">Search gifts</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cakes, flowers, birthday gifts..."
                className="h-12 w-full rounded-[4px] border border-borderLight bg-white px-4 text-sm text-rich placeholder:text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/10"
              />
            </label>

            <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:overflow-visible md:px-0" aria-label="Browse by occasion and gift type">
              <div className="flex w-max min-w-full flex-nowrap gap-2 pb-1 md:w-full md:flex-wrap">
                {OCCASION_FILTERS.map((occasion) => (
                  <button
                    key={occasion}
                    type="button"
                    onClick={() => setActiveOccasion(occasion)}
                    aria-pressed={activeOccasion === occasion}
                    className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${activeOccasion === occasion ? 'border-brand bg-brand text-white' : 'border-borderLight bg-white text-rich hover:border-brand hover:text-brand'}`}
                  >
                    {occasion}
                  </button>
                ))}
              </div>
            </div>

            <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Filter by budget">
              <div className="flex w-max min-w-full gap-2 pb-1">
                {BUDGET_FILTERS.map((budget) => (
                  <button
                    key={budget}
                    type="button"
                    onClick={() => setActiveBudget(budget)}
                    aria-pressed={activeBudget === budget}
                    className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${activeBudget === budget ? 'border-brand bg-surfaceSoft text-brand' : 'border-borderLight bg-white text-rich hover:border-brand hover:text-brand'}`}
                  >
                    {budget}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col gap-4 border-b border-borderLight pb-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#1e1e1e]">
                {activeCategory === 'All' ? 'All Gift Collections' : activeCategory}
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Showing {filteredProducts.length} of {productsData.length} gifts
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Mobile/Quick Category Pills */}
              <div className="flex flex-wrap gap-1.5 md:hidden">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-[4px] px-2.5 py-1 text-xs font-bold uppercase ${
                      activeCategory === cat
                        ? 'bg-brand text-white'
                        : 'bg-surfaceSoft text-black'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="h-9 border border-borderLight bg-white px-3 text-xs font-semibold text-rich focus:border-brand focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="discount">Sort: Best Discounts</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* 3-Column Responsive Product Grid (matching giftrosesbd.com 12px gap) */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-semibold text-[#333333]">
                No gifts matched your search.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 rounded-[4px] bg-brand px-5 py-2 text-xs font-bold uppercase text-white hover:bg-rich"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={handleSelectProduct}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        <FacebookFeed />
        <AbroadFaqSection />
        <BrandSections />
          </>
        )}
      </main>

      <ErrorBoundary onReset={() => setSelectedProduct(null)}>
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      </ErrorBoundary>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onCheckout={handleOpenCheckout}
      />

      <ErrorBoundary onReset={() => { setCheckoutOpen(false); }}>
        <CheckoutModal
          isOpen={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
          items={cart}
          onOrderComplete={handleOrderComplete}
        />
      </ErrorBoundary>
    </div>
  );
}
