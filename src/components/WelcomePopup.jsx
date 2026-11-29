import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, MessageCircle, Tag, X } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsapp';

const SESSION_KEY = 'midnight-surprise-welcome-popup-seen';
const PROMO_CODE = 'FIRST20';

export default function WelcomePopup({ productCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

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
      // ignore storage errors
    }
  };

  const copyCode = () => {
    navigator.clipboard?.writeText(PROMO_CODE).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-rich/60 px-4 py-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-popup-title"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-brand/20 bg-white shadow-2xl">
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close welcome message"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white hover:text-brand"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="bg-gradient-to-r from-[#8f1029] to-brand px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <img
              src="assets/brand/logo.jpg"
              alt="Midnight Surprise logo"
              className="h-11 w-11 rounded-full border-2 border-white/80 bg-white object-cover"
            />
            <div>
              <p className="text-base font-bold leading-tight">Midnight Surprise</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                First Order Welcome Offer
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#FFF9FA] px-6 py-5 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">
            <Tag className="h-3.5 w-3.5" /> Limited Welcome Discount
          </span>

          <h2 id="welcome-popup-title" className="mt-3 text-2xl font-extrabold text-rich">
            Flat 20% OFF Your First Order
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            Use the code below at checkout. Daily Dhaka delivery 2 PM-10 PM &amp; surprises at the stroke of the midnight hour.
          </p>

          <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border-2 border-dashed border-brand/40 bg-white px-4 py-3">
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Promo Code</p>
              <p className="font-mono text-lg font-extrabold tracking-widest text-brand">{PROMO_CODE}</p>
            </div>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-hover"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a
              href="#shop"
              onClick={closePopup}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-[4px] bg-brand px-4 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-hover"
            >
              Shop {productCount ? `${productCount} ` : ''}Gifts <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={buildWhatsAppLink('Hello Midnight Surprise! I want to order with my FIRST20 (20% off) first-order discount.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closePopup}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-[4px] border border-rich bg-white px-4 text-xs font-bold uppercase tracking-wide text-rich transition-colors hover:bg-rich hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={closePopup}
            className="mt-3 text-xs font-semibold text-muted underline underline-offset-2 hover:text-brand"
          >
            Continue browsing
          </button>
        </div>
      </div>
    </div>
  );
}