import { Clock, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsapp';

export default function Hero() {
  return (
    <section id="top" className="relative">
      {/* Full-Width Hero Banner */}
      <div className="relative min-h-[380px] md:min-h-[460px] w-full overflow-hidden bg-navy">
        <img
          src="assets/brand/cover-banner.jpg"
          alt="Midnight Surprise Dhaka Gift Delivery"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />

        <div className="relative mx-auto flex min-h-[380px] md:min-h-[460px] max-w-container items-center px-4 py-12">
          <div className="max-w-xl text-white">
            <span className="inline-flex items-center gap-1.5 rounded-[12px] bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              <Clock className="h-3.5 w-3.5" />
              12:01 AM Midnight Delivery • Dhaka
            </span>

            <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight">
              Unique Gifts for Every Occasion
            </h1>

            <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
              Find the perfect gift for your loved ones at Midnight Surprise. Luxury cakes, fresh
              flower bouquets, imported chocolates, balloons, and custom surprise hampers delivered
              at the stroke of midnight.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#shop"
                className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-white px-6 text-sm font-bold uppercase tracking-wide text-navy hover:bg-black hover:text-white transition-colors"
              >
                <span>Shop All 55 Gifts</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppLink(
                  'Hello Midnight Surprise! I want to customize a midnight gift package in Dhaka.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-white/60 bg-navy/60 px-5 text-sm font-bold uppercase tracking-wide text-white hover:bg-black hover:border-black transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Trust Strip (Overlapping Hero Bottom Edge) */}
      <div className="relative z-10 mx-auto -mt-6 max-w-container px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex items-center gap-3 border border-borderLight bg-white px-4 py-3.5 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-white">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#1e1e1e]">12:01 AM Midnight Slot</h2>
              <p className="text-xs text-muted">On-time surprise delivery across Dhaka</p>
            </div>
          </div>

          <div className="flex items-center gap-3 border border-borderLight bg-white px-4 py-3.5 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#1e1e1e]">Custom Gift Packages</h2>
              <p className="text-xs text-muted">Tailored to your budget &amp; occasion</p>
            </div>
          </div>

          <div className="flex items-center gap-3 border border-borderLight bg-white px-4 py-3.5 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-white">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#1e1e1e]">Direct WhatsApp Support</h2>
              <p className="text-xs text-muted">bKash, Nagad &amp; Cash on Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
