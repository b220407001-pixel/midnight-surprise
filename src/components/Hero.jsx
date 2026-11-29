import { Clock, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsapp';

export default function Hero() {
  return (
    <section id="top">
      {/* ── 2-Column Split Hero ───────────────────────────────────────── */}
      <div className="bg-[#FFF5F6] border-b border-borderLight">
        <div className="mx-auto max-w-container">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* LEFT — Text card */}
            <div className="flex flex-col justify-center px-6 py-10 md:px-10 md:py-14 order-2 md:order-1">
              {/* Badge */}
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                <Clock className="h-3.5 w-3.5" />
                12:01 AM Midnight Delivery • Dhaka
              </span>

              {/* Heading */}
              <h1 className="mt-5 text-3xl sm:text-4xl md:text-[2.5rem] font-bold leading-tight tracking-tight text-rich">
                Unique Gifts for{' '}
                <span className="text-brand">Every Occasion</span>
              </h1>

              {/* Sub-text */}
              <p className="mt-4 text-sm sm:text-[15px] text-muted leading-relaxed max-w-md">
                Luxury cakes, fresh flower bouquets, imported chocolates, balloons,
                and custom surprise hampers delivered at the stroke of midnight across Dhaka.
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#shop"
                  className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-brand px-6 text-sm font-bold uppercase tracking-wide text-white hover:bg-brand-hover transition-colors shadow-sm"
                >
                  <span>Shop All 64 Gifts</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppLink(
                    'Hello Midnight Surprise! I want to customize a midnight gift package in Dhaka.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-[4px] border-2 border-rich bg-white px-5 text-sm font-bold uppercase tracking-wide text-rich hover:bg-rich hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* RIGHT — Full cover banner, 100% visible, no overlay */}
            <div className="relative order-1 md:order-2 overflow-hidden bg-[#1a0a0d]" style={{ minHeight: '340px' }}>
              <img
                src="assets/brand/cover-banner.jpg"
                alt="Midnight Surprise — Bengali flowers and gift delivery banner"
                className="w-full h-full object-contain object-center md:absolute md:inset-0"
                style={{ maxHeight: '520px' }}
              />
            </div>

          </div>
        </div>
      </div>

      {/* ── 3-Column Trust Strip ─────────────────────────────────────── */}
      <div className="border-b border-borderLight bg-white">
        <div className="mx-auto max-w-container px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-borderLight">

            <div className="flex items-center gap-3 px-4 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white rounded-sm">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-rich">12:01 AM Midnight Slot</h2>
                <p className="text-xs text-muted">On-time surprise delivery across Dhaka</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white rounded-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-rich">Custom Gift Packages</h2>
                <p className="text-xs text-muted">Tailored to your budget &amp; occasion</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white rounded-sm">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-rich">Direct WhatsApp Support</h2>
                <p className="text-xs text-muted">bKash, Nagad &amp; Cash on Delivery</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
