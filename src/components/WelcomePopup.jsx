import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsapp';

const SESSION_KEY = 'midnight-surprise-welcome-popup-seen';
const PROMO_CODE = 'FIRST12';

export default function WelcomePopup({ productCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      const timer = window.setTimeout(() => setIsOpen(true), 8000);
      return () => window.clearTimeout(timer);
    } catch {
      const timer = window.setTimeout(() => setIsOpen(true), 8000);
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
      className="fixed inset-0 z-[70] flex items-center justify-center bg-rich/55 px-4 py-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-popup-title"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-lg border border-borderLight bg-white shadow-2xl">
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close welcome message"
          className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-surfaceSoft hover:text-rich"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="border-b border-borderLight bg-surfaceSoft px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src="assets/brand/logo.jpg"
              alt="Midnight Surprise logo"
              className="h-10 w-10 rounded-full border border-borderLight bg-white object-cover"
            />
            <div>
              <p className="font-serif text-base font-semibold leading-tight text-rich">Midnight Surprise</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                First Order Welcome Privilege
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white px-6 py-6 text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
            Welcome Offer
          </span>

          <h2 id="welcome-popup-title" className="mt-2 font-serif text-2xl font-semibold text-rich">
            12% Off Your First Order
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Apply the code below at checkout. Daily Dhaka delivery 2 PM – 10 PM &amp; scheduled midnight surprises.
          </p>

          <div className="mt-5 flex items-center justify-between gap-2 rounded-md border border-borderLight bg-surfaceSoft px-4 py-3">
            <div className="text-left">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Promo Code</p>
              <p className="font-mono text-base font-bold tracking-widest text-rich">{PROMO_CODE}</p>
            </div>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex h-8 items-center gap-1.5 rounded border border-rich/20 bg-white px-3 text-xs font-semibold uppercase tracking-wider text-rich transition-colors hover:border-brand hover:bg-brand hover:text-white"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a
              href="#shop"
              onClick={closePopup}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md bg-brand px-4 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-hover"
            >
              Shop {productCount ? `${productCount} ` : ''}Gifts <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={buildWhatsAppLink('Hello Midnight Surprise! I want to order with my FIRST12 (12% off) first-order discount.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closePopup}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md border border-borderLight bg-white px-4 text-xs font-semibold uppercase tracking-wider text-rich transition-colors hover:border-rich"
            >
              <MessageCircle className="h-3.5 w-3.5 text-brand" /> WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={closePopup}
            className="mt-3.5 text-xs font-medium text-muted underline underline-offset-4 hover:text-rich"
          >
            Continue browsing
          </button>
        </div>
      </div>
    </div>
  );
}
