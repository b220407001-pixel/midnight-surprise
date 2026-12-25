import { useEffect, useState } from 'react';
import { X, ShoppingBag, MessageCircle, Plus, Minus, Utensils, Share2, Check, Sparkles, Upload, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { compressImageFile, saveItemCustomization, getItemCustomization } from '../utils/customAttachments';
import {
  formatBDT,
  getDiscountPercent,
  buildWhatsAppLink,
  buildProductInquiryMessage,
  PRODUCT_ADDONS,
} from '../utils/whatsapp';

const DELIVERY_OPTIONS = [
  { id: 'day-evening', label: 'Day / Evening / Night (2:00 PM – 10:00 PM)', charge: 250 },
  { id: 'midnight', label: 'Scheduled Midnight (12:01 AM, Dhaka)', charge: 400 },
];

function getTodayDate() {
  const today = new Date();
  const pad = (value) => String(value).padStart(2, '0');
  return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
}

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);
  const [cakeCardMessage, setCakeCardMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(getTodayDate);
  const [deliveryTime, setDeliveryTime] = useState('day-evening');
  const [deliveryArea, setDeliveryArea] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [customTypes, setCustomTypes] = useState([]);
  const [customNote, setCustomNote] = useState('');
  const [customPhotos, setCustomPhotos] = useState([]);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  const CUSTOMIZE_MODES = [
    {
      id: 'personal-photos',
      title: 'Attach Personal Photos',
      desc: 'Add your own photos for cakes, photo frames, keepsake cards, or personalized hampers.',
    },
    {
      id: 'reference-design',
      title: 'Custom Design / Pinterest Reference',
      desc: 'Found a design on Pinterest or another page? Upload a screenshot and we will recreate it for you.',
    },
    {
      id: 'mix-match',
      title: 'Mix & Match from Multiple Packages',
      desc: 'Want specific items from different packages? Upload screenshots of the items to combine into one custom box.',
    },
  ];

  const handlePhotoUpload = async (event) => {
    const files = Array.from(event.target.files || []).slice(0, Math.max(0, 6 - customPhotos.length));
    if (!files.length) return;
    setUploadingPhotos(true);
    try {
      const processed = await Promise.all(files.map((f) => compressImageFile(f)));
      setCustomPhotos((prev) => [...prev, ...processed].slice(0, 6));
    } finally {
      setUploadingPhotos(false);
      event.target.value = '';
    }
  };

  useEffect(() => {
    setQty(1);
    setSelectedAddonIds([]);
    setCakeCardMessage('');
    setDeliveryDate(getTodayDate());
    setDeliveryTime('day-evening');
    setDeliveryArea('');
    const saved = product?.id ? getItemCustomization(product.id) : null;
    setShowCustomize(Boolean(saved));
    setCustomTypes(saved?.types || []);
    setCustomNote(saved?.note || '');
    setCustomPhotos(saved?.photos || []);
  }, [product?.id]);

  if (!product) return null;

  const selectedAddOns = PRODUCT_ADDONS.filter((addon) => selectedAddonIds.includes(addon.id));
  const addonsUnitTotal = selectedAddOns.reduce((sum, addon) => sum + addon.price, 0);
  const productSubtotal = (Number(product.price) || 0) * qty;
  const addonsSubtotal = addonsUnitTotal * qty;
  const selectedDelivery = DELIVERY_OPTIONS.find((option) => option.id === deliveryTime) || DELIVERY_OPTIONS[0];
  const isDigitalCard = product.category === 'Gift Cards';
  const effectiveDeliveryCharge = isDigitalCard ? 0 : selectedDelivery.charge;
  const totalPrice = productSubtotal + (isDigitalCard ? 0 : addonsSubtotal) + effectiveDeliveryCharge;
  const todayDate = getTodayDate();
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const isCustomPrice = product.price === null || product.price === undefined;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto bg-white shadow-2xl border border-borderLight">
        <button type="button" onClick={() => { const shareUrl = `${window.location.origin}${window.location.pathname}?product=${encodeURIComponent(product.id)}`; navigator.clipboard?.writeText(shareUrl).then(() => { setLinkCopied(true); window.setTimeout(() => setLinkCopied(false), 1800); }); }} className="absolute right-12 top-3 z-10 inline-flex h-8 items-center gap-1 rounded-full bg-white/95 px-3 text-[11px] font-bold text-rich shadow transition-colors hover:bg-brand hover:text-white" aria-label="Copy direct product link">{linkCopied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}<span>{linkCopied ? "Link Copied" : "Share"}</span></button>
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
            {product.imageUnavailable ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-surfaceSoft text-muted" aria-label="Food photo unavailable">
                <Utensils className="h-12 w-12" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wide">Photo unavailable</span>
              </div>
            ) : (
              <img
                src={product.image}
                alt={product.name}
                className={`h-full w-full ${product.category === 'Books' ? 'object-contain bg-neutral-50 p-3' : 'object-cover'}`}
              />
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col p-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              {product.restaurantLabel || product.category}
            </span>
            <h2 className="mt-1 text-xl font-bold text-[#1e1e1e] leading-snug">
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2.5">
              {isCustomPrice ? (
                <span className="text-lg font-bold text-brand">Contact for price</span>
              ) : (
                <>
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

              {!isDigitalCard && (<fieldset className="space-y-2">
                <legend className="mb-2 text-xs font-bold uppercase tracking-wide text-rich">
                  Make it Extra Special (Add-ons)
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {PRODUCT_ADDONS.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-[4px] border px-3 py-2 text-xs transition-colors ${checked ? 'border-brand bg-surfaceSoft' : 'border-borderLight bg-white hover:border-brand/50'}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => setSelectedAddonIds((current) => (
                            checked ? current.filter((id) => id !== addon.id) : [...current, addon.id]
                          ))}
                          className="h-4 w-4 accent-[#7F1D32]"
                        />
                        <span className="flex-1 font-medium text-rich">{addon.name}</span>
                        <span className="shrink-0 font-bold text-brand">+{formatBDT(addon.price)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>)}

              {isDigitalCard ? (
                <div className="rounded-lg border border-brand/20 bg-surfaceSoft p-3.5 text-xs text-rich">
                  <p className="font-bold text-brand uppercase tracking-wide">Instant Digital Delivery (0 BDT)</p>
                  <p className="mt-1 text-muted">Your digital code will be delivered to your WhatsApp or Email within 5-15 minutes after payment confirmation. Non-refundable once delivered.</p>
                </div>
              ) : (
              <fieldset className="space-y-3 rounded-[4px] border border-borderLight p-3">
                <legend className="px-1 text-xs font-bold uppercase tracking-wide text-rich">Delivery details</legend>

                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-rich">Message on Cake / Card (Optional)</span>
                  <input
                    type="text"
                    value={cakeCardMessage}
                    onChange={(event) => setCakeCardMessage(event.target.value)}
                    placeholder="e.g., Happy Birthday Riya!"
                    className="h-10 w-full rounded-[4px] border border-borderLight px-3 text-sm focus:border-brand focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-rich">Delivery Date</span>
                    <input
                      type="date"
                      value={deliveryDate}
                      min={todayDate}
                      onChange={(event) => setDeliveryDate(event.target.value)}
                      className="h-10 w-full rounded-[4px] border border-borderLight px-3 text-sm focus:border-brand focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-rich">Delivery Area / District</span>
                    <input
                      type="text"
                      value={deliveryArea}
                      onChange={(event) => setDeliveryArea(event.target.value)}
                      placeholder="e.g., Mirpur, Dhaka or your district"
                      className="h-10 w-full rounded-[4px] border border-borderLight px-3 text-sm focus:border-brand focus:outline-none"
                    />
                  </label>
                </div>
                <p className="text-[11px] leading-relaxed text-muted">Chattogram & Sylhet same-day: ৳999 · All Bangladesh: 1-3 days (by courier) or same-day via team member round-trip travel cost.</p>

                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-rich">Delivery Time Slot</span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {DELIVERY_OPTIONS.map((option) => {
                      const checked = deliveryTime === option.id;
                      return (
                        <label
                          key={option.id}
                          className={`flex cursor-pointer items-center gap-2 rounded-[4px] border px-3 py-2.5 text-xs transition-colors ${checked ? 'border-brand bg-surfaceSoft' : 'border-borderLight bg-white hover:border-brand/50'}`}
                        >
                          <input
                            type="radio"
                            name="product-delivery-slot"
                            value={option.id}
                            checked={checked}
                            onChange={() => setDeliveryTime(option.id)}
                            className="h-4 w-4 accent-[#7F1D32]"
                          />
                          <span className="flex-1 font-medium text-rich">{option.label}</span>
                          <span className="shrink-0 font-bold text-brand">{formatBDT(option.charge)}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </fieldset>)}

              {/* Customize & Attach Photos */}
              <div className="rounded-[4px] border border-brand/30 bg-surfaceSoft/60">
                <button
                  type="button"
                  onClick={() => setShowCustomize((open) => !open)}
                  className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-bold uppercase tracking-wide text-brand hover:bg-surfaceSoft transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span>Customize Package / Attach Photos {customPhotos.length > 0 ? `(${customPhotos.length})` : ''}</span>
                  </span>
                  {showCustomize ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
                </button>

                {showCustomize && (
                  <div className="space-y-3 border-t border-brand/20 bg-white p-3.5 text-xs">
                    <p className="text-[11px] leading-relaxed text-muted">
                      Select how you want to customize this order and attach your photos or reference screenshots. They will be sent automatically with your order after checkout.
                    </p>

                    <div className="space-y-2">
                      {CUSTOMIZE_MODES.map((mode) => {
                        const active = customTypes.includes(mode.title);
                        return (
                          <label
                            key={mode.id}
                            className={`flex cursor-pointer items-start gap-2.5 rounded-[4px] border p-2.5 transition-colors ${active ? 'border-brand bg-surfaceSoft' : 'border-borderLight hover:border-brand/50'}`}
                          >
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() =>
                                setCustomTypes((prev) =>
                                  active ? prev.filter((t) => t !== mode.title) : [...prev, mode.title]
                                )
                              }
                              className="mt-0.5 h-4 w-4 shrink-0 accent-[#7F1D32]"
                            />
                            <div>
                              <span className="block font-bold text-rich">{mode.title}</span>
                              <span className="mt-0.5 block text-[11px] leading-snug text-muted">{mode.desc}</span>
                            </div>
                          </label>
                        );
                      })}
                    </div>

                    <div>
                      <span className="mb-1.5 block font-semibold text-rich">
                        Upload Photos / Reference Screenshots (Up to 6 images)
                      </span>
                      <label className="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-[4px] border border-dashed border-brand/50 bg-surfaceSoft/50 px-3 py-3 text-center hover:bg-surfaceSoft transition-colors">
                        <Upload className="h-4 w-4 text-brand" />
                        <span className="font-semibold text-brand">
                          {uploadingPhotos ? 'Optimizing photos...' : 'Click to attach photos or screenshots'}
                        </span>
                        <span className="text-[10px] text-muted">Personal photos, Pinterest designs, or package screenshots</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          disabled={uploadingPhotos || customPhotos.length >= 6}
                          onChange={handlePhotoUpload}
                          className="sr-only"
                        />
                      </label>

                      {customPhotos.length > 0 && (
                        <div className="mt-2.5 grid grid-cols-3 gap-2">
                          {customPhotos.map((photo, idx) => (
                            <div key={idx} className="relative overflow-hidden rounded-[4px] border border-borderLight bg-surfaceSoft">
                              <img src={photo.preview} alt={photo.name} className="h-16 w-full object-cover" />
                              <button
                                type="button"
                                onClick={() => setCustomPhotos((prev) => prev.filter((_, i) => i !== idx))}
                                className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/75 text-white hover:bg-brand"
                                aria-label="Remove photo"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <label className="block">
                      <span className="mb-1 block font-semibold text-rich">Customization Note (Optional)</span>
                      <textarea
                        rows={2}
                        value={customNote}
                        onChange={(event) => setCustomNote(event.target.value)}
                        placeholder="Describe color changes, items to mix & match, or instructions for your attached photos..."
                        className="w-full rounded-[4px] border border-borderLight p-2.5 text-xs focus:border-brand focus:outline-none"
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="sticky bottom-0 z-10 border-t border-neutral-200 bg-white px-4 py-3">
                <div className="space-y-1.5 rounded-[4px] bg-surfaceSoft p-3 text-xs">
                  <div className="flex justify-between gap-3 text-rich"><span>Product{qty > 1 ? ` × ${qty}` : ''}</span><span>{isCustomPrice ? 'Contact for price' : formatBDT(productSubtotal)}</span></div>
                  <div className="flex justify-between gap-3 text-rich"><span>Add-ons{selectedAddOns.length && qty > 1 ? ` × ${qty}` : ''}</span><span>{formatBDT(addonsSubtotal)}</span></div>
                  <div className="flex justify-between gap-3 text-rich"><span>Delivery Charge</span><span className={isDigitalCard ? 'font-bold text-[#2e7d32]' : ''}>{isDigitalCard ? 'Free (Instant Digital)' : formatBDT(effectiveDeliveryCharge)}</span></div>
                  <div className="flex justify-between gap-3 border-t border-borderLight pt-2 text-sm font-bold text-brand">
                    <span>Grand Total</span>
                    <span aria-live="polite">{isCustomPrice ? `${formatBDT(addonsSubtotal + selectedDelivery.charge)} + product price` : formatBDT(totalPrice)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    saveItemCustomization(product.id, {
                      productId: product.id,
                      productName: product.name,
                      types: customTypes,
                      note: customNote.trim(),
                      photos: customPhotos.map(({ name, mimeType, base64, preview }) => ({ name, mimeType, base64, preview })),
                    });
                    onAddToCart(product, qty, selectedAddOns);
                    onClose();
                  }}
                  className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-brand text-sm font-semibold uppercase tracking-wider text-white hover:bg-brand-hover transition-colors"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{isCustomPrice ? 'Add to Order Request' : 'Add to Cart'}</span>
                </button>

                <a
                  href={buildWhatsAppLink(buildProductInquiryMessage(product, {
                    addOns: selectedAddOns,
                    quantity: qty,
                    totalPrice,
                    message: cakeCardMessage,
                    deliveryDate,
                    deliveryTime: `${selectedDelivery.label} — ${formatBDT(selectedDelivery.charge)}`,
                    deliveryArea,
                    deliveryCharge: selectedDelivery.charge,
                  }))}
                  onClick={() => window.fbq?.('track', 'Contact', {
                    content_name: product.name,
                    value: totalPrice,
                    currency: 'BDT',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 flex h-10 w-full items-center justify-center gap-2 rounded-md border border-borderLight bg-white text-xs font-semibold uppercase tracking-wider text-rich hover:border-rich transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-brand" />
                  <span>Order Directly via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
