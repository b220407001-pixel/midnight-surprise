import { Clock, MessageCircle, Sparkles, ArrowRight, Truck } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsapp';

export default function Hero({ productCount = 0 }) {
  return (
    <section id="top">
      <div className="border-b border-brand/10 bg-surfaceSoft">
        <div className="mx-auto flex max-w-container flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-2.5 text-center text-xs sm:text-sm">
          <Clock className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <span className="font-bold text-brand">Daily delivery: 2:00 PM – 10:00 PM (৳250) · Sharp 12:01 AM Midnight Surprise (৳400).</span>
        </div>
      </div>

      <div className="border-b border-borderLight bg-white">
        <div className="mx-auto max-w-container px-4 py-8 lg:py-12">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-12">
            <div className="order-2 flex flex-col justify-center md:order-1">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                <Truck className="h-3.5 w-3.5" />
                DHAKA GIFT DELIVERY · ORDER FROM ABROAD
              </span>

              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-rich sm:text-4xl md:text-[2.5rem]">
                Celebrate Every Moment—{' '}
                <span className="text-brand">Even From Miles Away.</span>
              </h1>

              <p className="mt-3 max-w-md text-sm font-medium leading-relaxed text-rich sm:text-[15px]">
                দূরে থেকেও প্রিয়জনের পাশে, ঢাকার প্রতিটি বিশেষ মুহূর্তে।
              </p>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
                Curated cakes, fresh florals, and custom hampers for birthdays, anniversaries, and everyday milestones. Order effortlessly from anywhere in the world for delivery across Dhaka.
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
                Daily delivery: <strong className="text-rich">2:00 PM – 10:00 PM (৳250)</strong> · Sharp <strong className="text-rich">12:01 AM Midnight Surprise (৳400)</strong>.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#shop" className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-brand px-6 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-brand-hover">
                <span>Shop All {productCount} Gifts</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppLink('Hello Midnight Surprise! I would like to order a gift for delivery in Bangladesh. I am messaging from: [country]. Occasion: [occasion].')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-[4px] border-2 border-rich bg-white px-5 text-sm font-bold uppercase tracking-wide text-rich transition-colors hover:bg-rich hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="order-1 overflow-hidden rounded-2xl border border-rose-100 shadow-md md:order-2">
              <img
                src="assets/brand/cover-banner.jpg"
                alt="Midnight Surprise gift delivery and celebration banner"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-borderLight bg-white">
        <div className="mx-auto max-w-container px-4">
          <div className="grid grid-cols-1 divide-y divide-borderLight sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-3 px-4 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-brand text-white"><Clock className="h-5 w-5" /></div>
              <div>
                <h2 className="text-sm font-bold text-rich">2:00 PM – 10:00 PM</h2>
                <p className="text-xs text-muted">Daily delivery across Dhaka</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-brand text-white"><Sparkles className="h-5 w-5" /></div>
              <div>
                <h2 className="text-sm font-bold text-rich">Made for Your Moment</h2>
                <p className="text-xs text-muted">Custom packages for your occasion</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-brand text-white"><MessageCircle className="h-5 w-5" /></div>
              <div>
                <h2 className="text-sm font-bold text-rich">From Anywhere to Bangladesh</h2>
                <p className="text-xs text-muted">Order from anywhere in the world</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
