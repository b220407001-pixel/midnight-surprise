import { ShoppingBag, MessageCircle, Utensils } from 'lucide-react';
import {
  formatBDT,
  getDiscountPercent,
  buildWhatsAppLink,
  buildProductInquiryMessage,
} from '../utils/whatsapp';

export default function ProductCard({ product, onSelect, onAddToCart }) {
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const isCustomPrice = product.price === null || product.price === undefined;

  return (
    <article className="group flex flex-col border border-borderLight bg-white transition-colors hover:border-brand/40">
      {/* 1:1 Square Image with Top-Left Pill Badge */}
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
              className="aspect-square w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
            />
          )}
        </button>

        {discount ? (
          <span className="absolute left-2.5 top-2.5 rounded-[12px] bg-brand px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
            -{discount}% OFF
          </span>
        ) : isCustomPrice ? (
          <span className="absolute left-2.5 top-2.5 rounded-[12px] bg-black/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
            Custom Quote
          </span>
        ) : null}
      </div>

      {/* Left-Aligned Content */}
      <div className="flex flex-1 flex-col p-3.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          {product.restaurantLabel || product.category}
        </span>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-1 text-left text-[15px] font-semibold leading-snug text-[#333333] line-clamp-2 hover:text-brand transition-colors"
        >
          {product.name}
        </button>

        {/* Price Row */}
        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          {isCustomPrice ? (
            <span className="text-sm font-semibold text-brand">Contact for price</span>
          ) : (
            <>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-muted line-through">
                  {formatBDT(product.originalPrice)}
                </span>
              )}
              <span className="text-base font-bold text-black">
                {formatBDT(product.price)}
              </span>
            </>
          )}
        </div>

        {/* Full-Width 40px Primary CTA */}
        <div className="mt-auto pt-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-[4px] bg-brand px-3 text-xs font-bold uppercase tracking-wide text-white hover:bg-brand-hover transition-colors"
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
              className="flex h-8 w-full items-center justify-center gap-1.5 rounded-[4px] bg-surfaceSoft px-3 text-[11px] font-bold uppercase tracking-wide text-brand hover:bg-[#FFE8EB] transition-colors"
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
