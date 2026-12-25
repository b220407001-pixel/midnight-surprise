import { useState } from 'react';
import { Menu, Search, ShoppingBag, X, PhoneCall, ChevronRight } from 'lucide-react';
import { CATEGORIES, WHATSAPP_DISPLAY, buildWhatsAppLink } from '../utils/whatsapp';
import DeliveryLocationSelector from './DeliveryLocationSelector';

export default function Header({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategorySelect,
  cartCount,
  onOpenCart,
  categoryCounts,
  activeView = 'catalog',
  onCatalogSelect,
  onFoodCartSelect,
  onGiftCardsSelect,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('CATEGORIES');

  const handleCatClick = (cat) => {
    onCatalogSelect?.();
    onCategorySelect(cat);
    setDrawerOpen(false);
    window.setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setDrawerOpen(false);
    const targetId = activeView === 'food-cart' ? 'food-cart' : 'shop';
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGiftCardsClick = () => {
    onGiftCardsSelect?.();
    setDrawerOpen(false);
    window.setTimeout(() => document.getElementById('gift-cards')?.scrollIntoView({ behavior: 'smooth' }), 0);
  };

  const handleFoodCartClick = () => {
    onFoodCartSelect?.();
    setDrawerOpen(false);
    window.setTimeout(() => {
      document.getElementById('food-cart')?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  const handleCatalogClick = () => {
    onCatalogSelect?.();
    setDrawerOpen(false);
    window.setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-borderLight">
        {/* Main Utility Row */}
        <div>
          <div className="mx-auto flex h-[68px] md:h-[76px] max-w-container items-center justify-between gap-3 px-4">
            {/* Left: Mobile Menu + DBID Badge + Location */}
            <div className="flex flex-1 items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="md:hidden p-1.5 text-rich hover:text-brand shrink-0"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
              <div
                className="hidden lg:flex items-center gap-2.5 h-11 md:h-12 rounded-md border border-borderLight bg-surfaceSoft px-2.5 text-left shrink-0"
                title="Verified by Ministry of Commerce, Government of Bangladesh"
              >
                <img
                  src="assets/brand/bd-gov-seal.svg"
                  alt="Government of Bangladesh Seal"
                  className="h-8 w-8 object-contain shrink-0"
                />
                <div className="flex flex-col justify-center leading-tight">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                    Ministry of Commerce
                  </span>
                  <span className="text-xs font-bold text-rich tracking-wide mt-0.5">
                    DBID: 811871874
                  </span>
                </div>
              </div>
              <div className="hidden xl:block">
                <DeliveryLocationSelector />
              </div>
            </div>

            {/* Center: Brand Logo & Name */}
            <a href="#top" className="flex items-center gap-3 shrink-0">
              <img
                src="assets/brand/logo.jpg"
                alt="Midnight Surprise Logo"
                className="h-11 w-11 md:h-12 md:w-12 rounded-full object-cover border border-borderLight"
              />
              <div className="leading-tight">
                <span className="block font-serif text-lg md:text-2xl font-semibold tracking-tight text-rich">
                  Midnight Surprise
                </span>
                <span className="hidden sm:block text-[10px] md:text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                  Curated Gifting &amp; Midnight Delivery
                </span>
              </div>
            </a>

            {/* Right: Search, WhatsApp & Cart */}
            <div className="flex flex-1 items-center justify-end gap-3 min-w-0">
              <form
                onSubmit={handleSearchSubmit}
                className="hidden md:flex flex-1 max-w-[220px] xl:max-w-[250px]"
              >
                <div className="relative flex w-full items-center">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search gifts..."
                    className="h-9 w-full rounded-md border border-borderLight bg-surfaceSoft/70 pl-3.5 pr-9 text-sm text-rich placeholder:text-muted focus:border-rich focus:bg-white focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label="Search products"
                    className="absolute right-1 flex h-7 w-7 items-center justify-center rounded text-muted hover:text-brand transition-colors"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </form>
              <a
                href={buildWhatsAppLink('Hello Midnight Surprise! I would like to place an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:flex items-center gap-1.5 text-xs font-medium text-rich hover:text-brand transition-colors"
              >
                <PhoneCall className="h-3.5 w-3.5 text-brand" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
              <button
                type="button"
                onClick={onOpenCart}
                className="relative flex items-center gap-2 rounded-md border border-borderLight bg-white px-3 py-1.5 text-sm font-medium text-rich hover:border-rich transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="hidden sm:inline">Cart</span>
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-semibold text-white">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Search Bar Row */}
          <div className="md:hidden px-4 pb-2.5">
            <form onSubmit={handleSearchSubmit} className="relative flex w-full items-center">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search gifts, bouquets, combos..."
                className="h-9 w-full rounded-md border border-borderLight bg-surfaceSoft/70 pl-3.5 pr-9 text-sm text-rich placeholder:text-muted focus:border-rich focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search products"
                className="absolute right-1 flex h-7 w-7 items-center justify-center rounded text-muted hover:text-brand transition-colors"
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Desktop Secondary Clean Editorial Navigation Bar */}
        <nav className="hidden md:block border-t border-borderLight/80 bg-white">
          <div className="mx-auto flex max-w-container items-center justify-between px-4">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {CATEGORIES.map((cat) => {
                const isActive = activeView === 'catalog' && activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCatClick(cat)}
                    className={`font-nav whitespace-nowrap border-b-2 px-3 py-2.5 text-[12px] font-semibold uppercase tracking-[0.07em] transition-colors ${
                      isActive
                        ? 'border-brand text-brand'
                        : 'border-transparent text-rich/80 hover:text-brand'
                    }`}
                  >
                    {cat}
                    {categoryCounts && categoryCounts[cat] !== undefined && (
                      <span className="ml-1 text-[11px] font-normal text-muted">
                        ({categoryCounts[cat]})
                      </span>
                    )}
                  </button>
                  );
                })}
              <button
                type="button"
                onClick={handleFoodCartClick}
                aria-current={activeView === 'food-cart' ? 'page' : undefined}
                className={`font-nav whitespace-nowrap border-b-2 px-3 py-2.5 text-[12px] font-semibold uppercase tracking-[0.07em] transition-colors ${
                  activeView === 'food-cart'
                    ? 'border-brand text-brand'
                    : 'border-transparent text-rich/80 hover:text-brand'
                }`}
              >
                Food Cart
              </button>
              <button
                type="button"
                onClick={handleGiftCardsClick}
                aria-current={activeView === 'gift-cards' ? 'page' : undefined}
                className={`font-nav whitespace-nowrap border-b-2 px-3 py-2.5 text-[12px] font-semibold uppercase tracking-[0.07em] transition-colors ${
                  activeView === 'gift-cards'
                    ? 'border-brand text-brand'
                    : 'border-transparent text-rich/80 hover:text-brand'
                }`}
              >
                Gift Cards
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-Out Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-[min(340px,100vw)] flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-borderLight px-4 py-3">
              <span className="font-bold text-brand">Midnight Surprise</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1 text-black"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 border-b border-borderLight bg-surfaceSoft font-nav text-xs font-bold uppercase">
              {['CATEGORIES', 'MENU'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setDrawerTab(tab)}
                  className={`py-3 text-center transition-colors ${
                    drawerTab === tab
                      ? 'border-b-2 border-brand bg-white text-brand'
                      : 'text-muted'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {drawerTab === 'CATEGORIES' ? (
                <ul className="divide-y divide-borderLight">
                  {CATEGORIES.map((cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => handleCatClick(cat)}
                        className={`flex w-full items-center justify-between py-3 text-left text-sm font-semibold uppercase ${
                          activeCategory === cat ? 'text-brand' : 'text-rich'
                        }`}
                      >
                        <span>
                          {cat}{' '}
                          {categoryCounts && categoryCounts[cat] !== undefined && (
                            <span className="text-xs font-normal text-muted">
                              ({categoryCounts[cat]})
                            </span>
                          )}
                        </span>
                        <ChevronRight className="h-4 w-4 text-muted" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="divide-y divide-borderLight text-sm font-semibold uppercase">
                  <li>
                    <a
                      href="#shop"
                      onClick={handleCatalogClick}
                      className="block py-3 text-rich hover:text-brand"
                    >
                      Shop All Gifts
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleFoodCartClick}
                      aria-current={activeView === 'food-cart' ? 'page' : undefined}
                      className={`flex w-full items-center justify-between py-3 text-left ${activeView === 'food-cart' ? 'text-brand' : 'text-rich hover:text-brand'}`}
                    >
                      Food Cart
                      <ChevronRight className="h-4 w-4 text-muted" />
                    </button>
                  </li>
                  <li>
                    <a
                      href="#about"
                      onClick={() => setDrawerOpen(false)}
                      className="block py-3 text-rich hover:text-brand"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#policies"
                      onClick={() => setDrawerOpen(false)}
                      className="block py-3 text-rich hover:text-brand"
                    >
                      Delivery, Return & Refund Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      onClick={() => setDrawerOpen(false)}
                      className="block py-3 text-rich hover:text-brand"
                    >
                      Contact (Kataban, Dhaka)
                    </a>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
