import { useEffect, useState } from 'react';
import { getSavedWishlist, toggleWishlistItem } from './MidnightExtras';
import { ShoppingBag, MessageCircle, Utensils } from 'lucide-react';
import {
  formatBDT,
  buildWhatsAppLink,
  buildProductInquiryMessage,
} from '../utils/whatsapp';

export default function ProductCard({ product, onSelect, onAddToCart }) {
  const [saved, setSaved] = useState(() =>
    getSavedWishlist().some((x) => String(x.id) === String(product?.id))
  );
  useEffect(() => {
    const sync = () => setSaved(getSavedWishlist().some((x) => String(x.id) === String(product?.id)));
    window.addEventListener('ms-wishlist-updated', sync);
    return () => window.removeEventListener('ms-wishlist-updated', sync);
  }, [product?.id]);

  const isCustomPrice = product.price === null || product.price === undefined;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-white/90 transition-all duration-300">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surfaceSoft">
        <button
          type="button"
          aria-label={saved ? 'Remove from saved' : 'Save gift'}
          onClick={(e) => {
            e.stopPropagation();
            setSaved(toggleWishlistItem(product));
          }}
          className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-sm shadow-sm backdrop-blur transition hover:scale-110"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={saved ? '#c2185b' : 'none'} stroke={saved ? '#c2185b' : '#555'} strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
        </button>
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="block h-full w-full text-left focus:outline-none"
          aria-label={`View ${product.name}`}
        >
          {product.imageUnavailable ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-surfaceSoft text-muted" aria-label="Food photo unavailable">
              <Utensils className="h-10 w-10" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wide">Photo unavailable</span>
            </div>
          ) : (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className={`aspect-square w-full transition-transform duration-500 group-hover:scale-[1.03] ${product.category === 'Books' ? 'object-contain bg-neutral-50 p-2' : 'object-cover'}`}
            />
          )}
        </button>

        {isCustomPrice && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-rich/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
            Custom Quote
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2.5 pb-3 pt-2.5 text-left">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-left text-[13.5px] font-semibold leading-snug text-rich line-clamp-2 transition-colors hover:text-brand"
        >
          {product.name}
        </button>

        <div className="mt-1 flex items-baseline justify-between gap-2">
          {isCustomPrice ? (
            <span className="text-xs font-semibold text-brand">Contact for price</span>
          ) : (
            <span className="text-[13.5px] font-bold text-rich/90">
              {formatBDT(product.price)}
            </span>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-1.5 pt-2.5">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-brand/[0.08] px-3 text-[11px] font-bold uppercase tracking-wider text-brand transition-colors hover:bg-brand hover:text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{isCustomPrice ? 'Request Quote' : 'Add to Cart'}</span>
          </button>

          {isCustomPrice && (
            <a
              href={buildWhatsAppLink(buildProductInquiryMessage(product))}
              onClick={() => window.fbq?.('track', 'Contact', {
                content_name: product.name,
                value: Number(product.price) || 0,
                currency: 'BDT',
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-7 w-full items-center justify-center gap-1 rounded-lg bg-surfaceSoft px-2 text-[10px] font-semibold uppercase tracking-wide text-muted transition-colors hover:text-brand"
            >
              <MessageCircle className="h-3 w-3" />
              <span>WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}