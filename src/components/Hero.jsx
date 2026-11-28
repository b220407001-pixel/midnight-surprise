import { Clock, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsapp';

export default function Hero() {
  return (
    <section id="top" className="relative">
      {/* Full-Width Hero Banner — crystal clear, no dark overlay on image */}
      <div className="relative min-h-[380px] md:min-h-[500px] w-full overflow-hidden bg-[#1a0a0d]">
        {/* Cover image at FULL opacity — sharp & vivid */}
        <img
          src="assets/brand/cover-banner.jpg"
          alt="Midnight Surprise Dhaka Gift Delivery"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Text-safe area: very subtle left-side gradient only where the text card sits */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

        <div className="relative mx-auto flex min-h-[380px] md:min-h-[500px] max-w-container items-center px-4 py-12">
          {/* Glassmorphic card behind text only — image stays fully visible on the right */}
          <div className="max-w-lg rounded-xl bg-black/40 backdrop-blur-[3px] px-6 py-7 border border-white/10 shadow-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              <Clock className="h-3.5 w-3.5" />
              12:01 AM Midnight Delivery • Dhaka
            </span>

            <h1 className="mt-4 text-3xl sm:text-4xl md:text-[2.6rem] font-bold leading-tight tracking-tight text-white drop-shadow-sm">
              Unique Gifts for Every Occasion
            </h1>

            <p className="mt-3 text-sm sm:text-[15px] text-white/85 leading-relaxed">
              Luxury cakes, fresh flower bouquets, imported chocolates, balloons, and custom
              surprise hampers delivered at the stroke of midnight across Dhaka.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#shop"
                className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-brand px-6 text-sm font-bold uppercase tracking-wide text-white hover:bg-brand-hover transition-colors shadow-md"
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
                className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-white/70 bg-white/10 px-5 text-sm font-bold uppercase tracking-wide text-white hover:bg-white hover:text-rich transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Trust Strip */}
      <div className="relative z-10 mx-auto -mt-6 max-w-container px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex items-center gap-3 border border-borderLight bg-white px-4 py-3.5 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-rich">12:01 AM Midnight Slot</h2>
              <p className="text-xs text-muted">On-time surprise delivery across Dhaka</p>
            </div>
          </div>

          <div className="flex items-center gap-3 border border-borderLight bg-white px-4 py-3.5 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-rich">Custom Gift Packages</h2>
              <p className="text-xs text-muted">Tailored to your budget &amp; occasion</p>
            </div>
          </div>

          <div className="flex items-center gap-3 border border-borderLight bg-white px-4 py-3.5 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-rich">Direct WhatsApp Support</h2>
              <p className="text-xs text-muted">bKash, Nagad &amp; Cash on Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
