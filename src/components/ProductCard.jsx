import { ShoppingBag, MessageCircle, Utensils } from 'lucide-react';
import {
  formatBDT,
  buildWhatsAppLink,
  buildProductInquiryMessage,
} from '../utils/whatsapp';

export default function ProductCard({ product, onSelect, onAddToCart }) {
  const isCustomPrice = product.price === null || product.price === undefined;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-borderLight/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-lg">
      {/* 1:1 Square Image */}
      <div className="relative aspect-square w-full overflow-hidden bg-surfaceSoft">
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
              className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          )}
        </button>

        {isCustomPrice && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-black/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
            Custom Quote
          </span>
        )}
      </div>

      {/* Boutique Centered Content */}
      <div className="flex flex-1 flex-col items-center p-3.5 text-center">
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
          {product.restaurantLabel || product.category}
        </span>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-1 text-center text-[14px] font-semibold leading-snug text-rich line-clamp-2 transition-colors hover:text-brand"
        >
          {product.name}
        </button>

        {/* Price Row */}
        <div className="mt-2 flex items-baseline justify-center">
          {isCustomPrice ? (
            <span className="text-xs font-semibold text-brand">Contact for price</span>
          ) : (
            <span className="text-[15px] font-bold text-rich">
              {formatBDT(product.price)}
            </span>
          )}
        </div>

        {/* Sleek Boutique CTA */}
        <div className="mt-auto flex w-full flex-col gap-1.5 pt-3">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-brand px-3 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-hover"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{isCustomPrice ? 'Add to Request' : 'Add to Cart'}</span>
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
              className="flex h-8 w-full items-center justify-center gap-1.5 rounded-full bg-surfaceSoft px-3 text-[11px] font-bold uppercase tracking-wide text-brand transition-colors hover:bg-[#FFE8EB]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Quote</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}