import { useMemo, useState } from 'react';
import productsData from './data/products.json';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import BrandSections from './components/BrandSections';
import FounderSection from './components/FounderSection';
import ErrorBoundary from './components/ErrorBoundary';
import { CATEGORIES } from './utils/whatsapp';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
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
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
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
  }, [searchQuery, activeCategory, sortBy]);

  const handleAddToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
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

  const handleOpenCheckout = () => {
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
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onCategorySelect={setActiveCategory}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        categoryCounts={categoryCounts}
      />

      <main className="flex-1">
        <Hero />

        <FounderSection />

        {/* Shop / Catalog Section */}
        <section id="shop" className="mx-auto max-w-container px-4 py-12 md:py-16">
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
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="mt-4 rounded-[4px] bg-brand px-5 py-2 text-xs font-bold uppercase text-white hover:bg-rich"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={setSelectedProduct}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        <BrandSections />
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
