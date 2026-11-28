import { useState } from 'react';
import { X, ShoppingBag, MessageCircle, Plus, Minus } from 'lucide-react';
import {
  formatBDT,
  getDiscountPercent,
  buildWhatsAppLink,
  buildProductInquiryMessage,
} from '../utils/whatsapp';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const isCustomPrice = product.price === null || product.price === undefined;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white shadow-2xl border border-borderLight">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-black shadow hover:bg-black hover:text-white transition-colors"
          aria-label="Close product details"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Square Image */}
          <div className="relative aspect-square bg-surfaceSoft">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {discount && (
              <span className="absolute left-3 top-3 rounded-[12px] bg-brand px-3 py-1 text-xs font-semibold uppercase text-white">
                -{discount}% OFF
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col p-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              {product.category}
            </span>
            <h2 className="mt-1 text-xl font-bold text-[#1e1e1e] leading-snug">
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2.5">
              {isCustomPrice ? (
                <span className="text-lg font-bold text-brand">Contact for price</span>
              ) : (
                <>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-muted line-through">
                      {formatBDT(product.originalPrice)}
                    </span>
                  )}
                  <span className="text-2xl font-bold text-black">
                    {formatBDT(product.price)}
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#333333]">
              {product.description}
            </p>

            {product.variations && product.variations.length > 0 && (
              <div className="mt-4">
                <span className="block text-xs font-bold uppercase text-muted mb-1.5">
                  Includes / Options
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.variations.map((v, i) => (
                    <span
                      key={i}
                      className="rounded-[4px] border border-borderLight bg-surfaceSoft px-2.5 py-1 text-xs text-black"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Actions */}
            <div className="mt-auto pt-6 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase text-muted">Quantity:</span>
                <div className="flex items-center border border-borderLight">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="flex h-9 w-9 items-center justify-center text-black hover:bg-surfaceSoft"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="flex h-9 w-9 items-center justify-center text-black hover:bg-surfaceSoft"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty);
                  onClose();
                }}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-brand text-sm font-bold uppercase tracking-wide text-white hover:bg-rich transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{isCustomPrice ? 'Add to Order Request' : 'Add to Cart'}</span>
              </button>

              <a
                href={buildWhatsAppLink(buildProductInquiryMessage(product))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-full items-center justify-center gap-2 rounded-[4px] border border-brand bg-white text-xs font-bold uppercase tracking-wide text-brand hover:bg-brand hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order Directly via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
