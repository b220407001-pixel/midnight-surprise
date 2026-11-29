import { useEffect, useState } from 'react';
import { ArrowRight, Clock3, Gift, MessageCircle, Truck, X } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsapp';

const SESSION_KEY = 'midnight-surprise-welcome-popup-seen';

export default function WelcomePopup({ productCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      const timer = window.setTimeout(() => setIsOpen(true), 700);
      return () => window.clearTimeout(timer);
    } catch {
      const timer = window.setTimeout(() => setIsOpen(true), 700);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // The popup remains dismissible even when browser storage is unavailable.
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-rich/65 px-4 py-6 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="welcome-popup-title">
      <div className="relative max-h-[calc(100vh-3rem)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-brand/20 bg-white shadow-2xl">
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close welcome message"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-rich shadow-sm transition-colors hover:bg-brand hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[390px] overflow-hidden bg-brand px-6 py-8 text-white sm:px-9 sm:py-10">
            <img src="assets/brand/cover-banner.jpg" alt="Midnight Surprise cover banner" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#8f1029]/90 via-[#b51f45]/72 to-[#fff1f4]/30" />
            <div className="relative flex h-full flex-col justify-between">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <img
                    src="assets/brand/logo.jpg"
                    alt="Midnight Surprise logo"
                    className="h-14 w-14 rounded-full border-2 border-white/80 bg-white object-cover"
                  />
                  <div>
                    <p className="text-lg font-bold leading-tight">Midnight Surprise</p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">Making Moments Magical</p>
                  </div>
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/85">Send Gifts, Spread Smiles</p>
                <h2 id="welcome-popup-title" className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">Anywhere in Bangladesh.</h2>
                <p className="mt-2 max-w-sm text-sm font-medium leading-relaxed text-white/90">We deliver your love with care to your special ones.</p>
                <div className="mt-5 flex flex-wrap gap-1.5 text-[10px] font-bold uppercase tracking-wide">
                  {['Birthdays', 'Anniversaries', "Father's Day", "Mother's Day", 'Corporate Events', 'Homecoming', 'Well Wishing', 'Seasonal Fruits', 'Lunch/Dinner Delivery'].map((service) => (
                    <span key={service} className="rounded-full border border-white/45 bg-white/15 px-2.5 py-1 backdrop-blur-sm">{service}</span>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-2 text-center text-[11px] font-semibold sm:grid-cols-4">
                <div className="rounded-lg bg-white/15 px-2 py-2.5 backdrop-blur-sm"><Gift className="mx-auto mb-1 h-5 w-5" />{productCount}+ gifts</div>
                <div className="rounded-lg bg-white/15 px-2 py-2.5 backdrop-blur-sm"><Truck className="mx-auto mb-1 h-5 w-5" />Dhaka delivery</div>
                <div className="rounded-lg bg-white/15 px-2 py-2.5 backdrop-blur-sm"><Clock3 className="mx-auto mb-1 h-5 w-5" />12:01 AM delivery</div>
                <div className="rounded-lg bg-white/15 px-2 py-2.5 backdrop-blur-sm">International orders accepted</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center bg-[#FFF7F8] px-6 py-8 sm:px-9 sm:py-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">A thoughtful surprise is one click away</p>
            <h3 className="mt-3 text-2xl font-bold leading-tight text-rich sm:text-3xl">Celebrate birthdays, anniversaries & everyday milestones.</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Order from abroad or anywhere in Bangladesh. We deliver across Dhaka every day from 2:00 PM – 10:00 PM, with sharp 12:01 AM midnight surprises available.
            </p>

            <div className="mt-5 rounded-xl border border-brand/15 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-brand">Delivery made simple</p>
              <p className="mt-2 text-sm font-semibold text-rich">Daily delivery ৳250 · Midnight surprise ৳400</p>
              <p className="mt-1 text-xs text-muted">Need something custom or last-minute? Message us and we’ll help curate it.</p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#shop" onClick={closePopup} className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] bg-brand px-5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-hover">
                Shop {productCount} gifts <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppLink('Hello Midnight Surprise! I would like help choosing a gift for delivery in Dhaka.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closePopup}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border-2 border-rich bg-white px-5 text-sm font-bold uppercase tracking-wide text-rich transition-colors hover:bg-rich hover:text-white"
              >
                <MessageCircle className="h-4 w-4" /> Chat with us
              </a>
            </div>
            <button type="button" onClick={closePopup} className="mt-4 text-center text-xs font-semibold text-muted underline underline-offset-2 hover:text-brand">
              Continue browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
