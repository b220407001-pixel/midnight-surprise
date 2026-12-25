import { trackMetaEvent } from './utils/metaTracking';
import { useEffect, useMemo, useState } from 'react';
import MidnightGeoSection from './components/MidnightGeoSection';
import MidnightExtras from './components/MidnightExtras';
import MidnightDynamics from './components/MidnightDynamics';
import FestivePopper from './components/FestivePopper';
import productsData from './data/products.json';
import FoodCartView from './components/FoodCartView';
import GiftCardsView from './components/GiftCardsView';
import BooksView from './components/BooksView';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import FacebookFeed from './components/FacebookFeed';
import ProductCard from './components/ProductCard';
import CatalogShelfGrid from './components/CatalogShelfGrid';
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
  const [activeSubcategory, setActiveSubcategory] = useState('All');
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
      const matchCat = activeCategory === 'All' ? p.category !== 'Books' : p.category === activeCategory;
      const matchSubcategory = activeCategory !== 'Gifts' || activeSubcategory === 'All' || p.subcategory === activeSubcategory;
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
      return matchCat && matchSubcategory && matchQuery && matchOccasion && matchBudget;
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
  }, [searchQuery, activeCategory, activeSubcategory, activeOccasion, activeBudget, sortBy]);

  const handleCategorySelect = (category) => {
    setActiveCategory(category);
    setActiveSubcategory('All');
  };

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setActiveSubcategory('All');
    setActiveOccasion('All');
    setActiveBudget('All Budgets');
  };

  const handleAddToCart = (product, qty = 1, selectedAddOns = []) => {
    const addonPrice = selectedAddOns.reduce((sum, addon) => sum + (Number(addon.price) || 0), 0);
    trackMetaEvent('AddToCart', {
      content_ids: [String(product.id)],
      content_name: product.name || product.title || '',
      content_type: 'product',
      value: ((Number(product.price) || 0) + addonPrice) * qty,
      currency: 'BDT',
    });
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
    trackMetaEvent('ViewContent', {
      content_ids: [String(product.id)],
      content_name: product.name || product.title || '',
      content_type: 'product',
      value: Number(product.price) || 0,
      currency: 'BDT',
    });
    setSelectedProduct(product);
  };

  const handleOpenCheckout = () => {
    const contentIds = [...new Set(cart.map((item) => String(item.id).split('::')[0]))];
    const value = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * item.qty, 0);
    const numItems = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    trackMetaEvent('InitiateCheckout', {
      content_ids: contentIds,
      content_type: 'product',
      value,
      currency: 'BDT',
      num_items: numItems,
    });
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    if (cart.length > 0) {
      const contentIds = [...new Set(cart.map((item) => String(item.id).split('::')[0]))];
      const value = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (item.qty || 1), 0);
      const numItems = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
      window.fbq?.('track', 'Purchase', {
        content_ids: contentIds,
        content_type: 'product',
        value,
        currency: 'BDT',
        num_items: numItems,
      });
    }
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  useEffect(() => {
    try {
      const id = new URLSearchParams(window.location.search).get('product');
      if (!id) return;
      const found = productsData.find((p) => String(p.id) === String(id));
      if (found) {
        window.fbq?.('track', 'ViewContent', {
          content_ids: [String(found.id)],
          content_name: found.name || found.title || '',
          content_type: 'product',
          value: Number(found.price) || 0,
          currency: 'BDT',
        });
        setSelectedProduct(found);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (selectedProduct?.id) {
        url.searchParams.set('product', String(selectedProduct.id));
        window.fbq?.('track', 'ViewContent', {
          content_ids: [String(selectedProduct.id)],
          content_name: selectedProduct.name,
          content_type: 'product',
          value: Number(selectedProduct.price) || 0,
          currency: 'BDT',
        });
      } else {
        url.searchParams.delete('product');
      }
      window.history.replaceState({}, '', url.toString());
    } catch {}
  }, [selectedProduct]);


  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <FestivePopper />
      <MidnightDynamics />
      <MidnightExtras />
      <Header
        searchQuery={activeView === 'food-cart' ? foodSearchQuery : searchQuery}
        onSearchChange={activeView === 'food-cart' ? setFoodSearchQuery : setSearchQuery}
        activeCategory={activeCategory}
        onCategorySelect={handleCategorySelect}
        activeView={activeView}
        onCatalogSelect={() => { setActiveView('catalog'); if (activeCategory === 'Books') handleCategorySelect('All'); else setActiveSubcategory('All'); }}
        onFoodCartSelect={() => setActiveView('food-cart')}
        onGiftCardsSelect={() => setActiveView('gift-cards')}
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
        ) : activeView === 'gift-cards' ? (
          <GiftCardsView searchQuery={searchQuery} onSelectProduct={handleSelectProduct} onAddToCart={handleAddToCart} />
        ) : activeCategory === 'Books' ? (
          <BooksView
            products={productsData.filter((p) => p.category === 'Books')}
            searchQuery={searchQuery}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onBackToCatalog={() => handleCategorySelect('All')}
          />
        ) : (
          <>
        <Hero productCount={productsData.length} />

        <TrustBar />

        <FounderSection productCount={productsData.length} />

        {/* Shop / Catalog Section */}
        <section id="shop" className="mx-auto max-w-container px-4 py-5 md:py-7">
          <div className="mb-4 space-y-2.5">

            <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Filter by budget">
              <div className="flex w-max min-w-full gap-2 pb-1">
                {BUDGET_FILTERS.map((budget) => (
                  <button
                    key={budget}
                    type="button"
                    onClick={() => setActiveBudget(budget)}
                    aria-pressed={activeBudget === budget}
                    className={`shrink-0 rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors ${activeBudget === budget ? 'border-brand bg-brand text-white' : 'border-borderLight bg-white text-rich hover:border-rich'}`}
                  >
                    {budget}
                  </button>
                ))}
              </div>
            </div>
            {activeCategory === 'Gifts' && (
              <div className="flex flex-wrap items-center gap-2" aria-label="Filter Gifts by subcategory">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">Collection</span>
                {[
                  { label: 'All Gifts', value: 'All' },
                  { label: 'Unilever Gift Hampers', value: 'Unilever Gift Hampers' },
                ].map(({ label, value }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setActiveSubcategory(value)}
                    aria-pressed={activeSubcategory === value}
                    className={`rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors ${activeSubcategory === value ? 'border-brand bg-brand text-white' : 'border-borderLight bg-white text-rich hover:border-rich'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b border-borderLight pb-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-rich">
                {activeCategory === 'Gifts' && activeSubcategory !== 'All' ? activeSubcategory : activeCategory === 'All' ? 'All Gift Collections' : activeCategory}
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Showing {filteredProducts.length} of {productsData.filter((p) => p.category !== 'Books').length} gifts
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Mobile/Quick Category Pills */}
              <div className="flex flex-wrap gap-1.5 md:hidden">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategorySelect(cat)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${
                      activeCategory === cat
                        ? 'border-brand bg-brand text-white'
                        : 'border-borderLight bg-surfaceSoft text-rich'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <label className="relative inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-borderLight bg-white px-3 text-xs font-medium text-rich transition-colors hover:border-rich">
                <span className="text-muted">Delivery date:</span>
                <input type="date" aria-label="Choose a delivery date" min={new Date().toISOString().split("T")[0]} onChange={(e) => { try { window.localStorage.setItem("preferred-delivery-date", e.target.value); } catch {} }} className="w-[108px] cursor-pointer bg-transparent text-[11px] font-semibold text-rich focus:outline-none" />
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="h-9 rounded-md border border-borderLight bg-white px-3 text-xs font-medium text-rich focus:border-rich focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-medium text-rich">
                No gifts matched your search.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 rounded-md bg-brand px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-brand-hover"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <CatalogShelfGrid products={filteredProducts} categories={CATEGORIES.filter((c) => c !== 'Books')} activeCategory={activeCategory} searchQuery={searchQuery} activeBudget={activeBudget} onCategorySelect={handleCategorySelect} onSelectProduct={handleSelectProduct} onAddToCart={handleAddToCart} />
          )}
        </section>

        <FacebookFeed />
        <AbroadFaqSection />
        <MidnightGeoSection />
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
