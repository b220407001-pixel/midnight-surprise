import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Utensils } from 'lucide-react';
import { formatBDT } from '../utils/whatsapp';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onCheckout,
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + (item.price || 0) * item.qty, 0);
  const hasCustomPriceItems = items.some((item) => item.price === null || item.price === undefined);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-borderLight px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-brand" />
            <h2 className="text-base font-bold uppercase tracking-wide text-black">
              Your Cart ({items.reduce((s, i) => s + i.qty, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-rich hover:text-brand"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-12 w-12 text-borderLight" />
              <p className="mt-3 text-sm font-semibold text-[#333333]">Your cart is empty</p>
              <p className="mt-1 text-xs text-muted">
                Browse our Dhaka midnight gifts, bouquets, and combos to get started.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-[4px] bg-brand px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-rich transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-borderLight">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3.5 py-4 first:pt-0">
                  {item.imageUnavailable ? (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center border border-borderLight bg-surfaceSoft text-muted" aria-label="Food photo unavailable">
                      <Utensils className="h-6 w-6" aria-hidden="true" />
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`h-20 w-20 shrink-0 border border-borderLight ${item.category === 'Books' ? 'object-contain bg-neutral-50 p-1' : 'object-cover'}`}
                    />
                  )}
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#1e1e1e] line-clamp-2">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="text-muted hover:text-red-600"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="mt-0.5 text-xs text-muted">{item.restaurantLabel || item.category}</span>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center border border-borderLight">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty - 1)}
                          className="flex h-7 w-7 items-center justify-center hover:bg-surfaceSoft"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty + 1)}
                          className="flex h-7 w-7 items-center justify-center hover:bg-surfaceSoft"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-black">
                        {item.price ? formatBDT(item.price * item.qty) : 'Custom Quote'}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-borderLight bg-surfaceSoft p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#333333]">Subtotal</span>
              <span className="text-lg font-bold text-black">{formatBDT(subtotal)}</span>
            </div>
            {hasCustomPriceItems && (
              <p className="mt-1 text-[11px] text-brand">
                * Includes custom-priced item(s) — final quote will be confirmed on WhatsApp/call.
              </p>
            )}

            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-brand text-sm font-bold uppercase tracking-wide text-white hover:bg-rich transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
