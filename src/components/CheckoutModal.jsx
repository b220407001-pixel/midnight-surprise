import { useState, useRef, useCallback, useEffect } from 'react';
import { X, MessageCircle, CheckCircle2, Send, AlertCircle, Copy, Check, Upload, Tag } from 'lucide-react';
import {
  DELIVERY_SLOTS,
  formatBDT,
  buildWhatsAppLink,
  buildOrderWhatsAppMessage,
} from '../utils/whatsapp';

import { compressImageFile, getAllCustomizations, clearCustomizations } from '../utils/customAttachments';
import { getFlashOfferRemainingMs, formatCountdown } from '../utils/flashOffer';

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

// ── Payment method definitions ────────────────────────────────────────────────
const PAYMENT_OPTS = [
  {
    id: 'bKash',
    label: 'bKash',
    emoji: 'bK',
    logo: 'assets/payments/bkash.svg',
    color: 'bg-[#E2136E]',
    type: 'Send Money (Personal)',
    number: '01814790752',
    holder: 'Mst. Sayda Akter',
    fields: [
      { label: 'Send Money To', value: '01814790752', copyable: true },
      { label: 'Account Holder', value: 'Mst. Sayda Akter', copyable: false },
      { label: 'Method', value: 'Send Money (Personal)', copyable: false },
    ],
  },
  {
    id: 'Nagad',
    label: 'Nagad',
    emoji: 'Ng',
    logo: 'assets/payments/nagad.png',
    color: 'bg-[#F05A28]',
    type: 'Send Money (Personal)',
    number: '01814790752',
    holder: 'Salman Saad',
    fields: [
      { label: 'Send Money To', value: '01814790752', copyable: true },
      { label: 'Account Holder', value: 'Salman Saad', copyable: false },
      { label: 'Method', value: 'Send Money (Personal)', copyable: false },
    ],
  },
  {
    id: 'Bank',
    label: 'Bank Transfer',
    emoji: 'EBL',
    logo: 'assets/payments/ebl.png',
    color: 'bg-[#1a3a6b]',
    type: 'Eastern Bank PLC',
    holder: 'Salman Saad',
    fields: [
      { label: 'Account Name', value: 'Salman Saad', copyable: false },
      { label: 'Account Number', value: '1171440013588', copyable: true },
      { label: 'Bank', value: 'Eastern Bank PLC', copyable: false },
      { label: 'Branch', value: 'Moghbazar Branch', copyable: false },
            { label: 'Routing Number', value: '095274188', copyable: true },
    ],
  },
  {
    id: 'Abroad',
    label: 'Pay from Abroad',
    emoji: 'INT',
    logo: 'assets/payments/abroad.png',
    color: 'bg-[#0F766E]',
    type: 'TapTap Send / Remitly / Wise',
    number: '01814790752',
    holder: 'Mst. Sayda Akter / Salman Saad',
    fields: [
      { label: 'Recommended Apps', value: 'TapTap Send, Remitly, Wise, or WorldRemit', copyable: false },
      { label: 'Send to bKash', value: '01814790752', copyable: true },
      { label: 'bKash Holder', value: 'Mst. Sayda Akter (Personal)', copyable: false },
      { label: 'Or Bank (EBL)', value: '1171440013588', copyable: true },
      { label: 'EBL Details', value: 'Salman Saad \u00B7 Eastern Bank PLC, Moghbazar \u00B7 Routing: 095274188', copyable: false },
    ],
  },
];

// Normalize a cart item so name/price/qty are always safe regardless of
// whether the product JSON used "title" vs "name" (old AI agents used "title").
function normalizeItem(item) {
  return {
    ...item,
    name: item.name || item.title || 'Unknown Product',
    price: (item.price === null || item.price === undefined) ? null : Number(item.price),
    qty: Number(item.qty) || 1,
  };
}

function getDefaultDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

// Compress image via canvas → base64 JPEG
function compressImage(file, maxWidth = 1200, quality = 0.75) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new window.Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        const base64 = dataUrl.split(',')[1];
        resolve({ base64, mimeType: 'image/jpeg', name: file.name.replace(/\.[^.]+$/, '.jpg') });
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// Copy-to-clipboard button
function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="ml-2 inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide border border-brand text-brand hover:bg-brand hover:text-white transition-colors"
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

// Payment details panel
function PaymentDetails({ opt }) {
  return (
    <div className="mt-3 rounded-lg border border-borderLight bg-[#FAFAFA] px-4 py-3 space-y-2">
      {opt.fields.map((f) => (
        <div key={f.label} className="flex items-center justify-between gap-2 text-sm">
          <span className="text-xs text-muted shrink-0 w-32">{f.label}</span>
          <span className="font-semibold text-rich flex-1">{f.value}</span>
          {f.copyable && <CopyBtn text={f.value} />}
        </div>
      ))}
    </div>
  );
}

export default function CheckoutModal({ isOpen, onClose, items: rawItems, onOrderComplete }) {
  // Normalize all cart items defensively — guards against null price,
  // "title" instead of "name", non-numeric qty, etc.
  const items = (rawItems || []).map(normalizeItem).filter((i) => i.name && i.qty > 0);

  // ── ALL hooks must be called before any early return (Rules of Hooks) ──────
  const [form, setForm] = useState({
    name: '',
    phone: '',
    area: '',
    address: '',
    deliveryDate: getDefaultDate(),
    deliverySlot: DELIVERY_SLOTS[0],
    message: '',
    paymentMethod: 'bKash',
    trxId: '',
  });
  const [screenshot, setScreenshot] = useState(null); // { base64, mimeType, name, previewUrl }
  const [submitting, setSubmitting] = useState(false);
  const [showCheckoutCustomize, setShowCheckoutCustomize] = useState(false);
  const [checkoutCustomTypes, setCheckoutCustomTypes] = useState([]);
  const [checkoutCustomNote, setCheckoutCustomNote] = useState('');
  const [checkoutCustomPhotos, setCheckoutCustomPhotos] = useState([]);
  const [uploadingCustomPhotos, setUploadingCustomPhotos] = useState(false);

  const CHECKOUT_CUSTOM_MODES = [
    { id: 'personal-photos', title: 'Attach Personal Photos', desc: 'Your own photos for cakes, frames, cards, or hampers.' },
    { id: 'reference-design', title: 'Custom Design / Pinterest Reference', desc: 'Upload a screenshot of a design you want us to recreate.' },
    { id: 'mix-match', title: 'Mix & Match from Multiple Packages', desc: 'Upload screenshots of items from different packages to combine.' },
  ];

  const handleCheckoutPhotoUpload = async (event) => {
    const files = Array.from(event.target.files || []).slice(0, Math.max(0, 6 - checkoutCustomPhotos.length));
    if (!files.length) return;
    setUploadingCustomPhotos(true);
    try {
      const processed = await Promise.all(files.map((f) => compressImageFile(f)));
      setCheckoutCustomPhotos((prev) => [...prev, ...processed].slice(0, 6));
    } finally {
      setUploadingCustomPhotos(false);
      event.target.value = '';
    }
  };
  const [error, setError] = useState('');
  const [orderResult, setOrderResult] = useState(null);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponFeedback, setCouponFeedback] = useState({ type: '', text: '' });
  const [flashRemainingMs, setFlashRemainingMs] = useState(() => getFlashOfferRemainingMs());

  useEffect(() => {
    const sync = () => setFlashRemainingMs(getFlashOfferRemainingMs());
    sync();
    const id = setInterval(sync, 1000);
    window.addEventListener('ms-flash-offer-updated', sync);
    return () => {
      clearInterval(id);
      window.removeEventListener('ms-flash-offer-updated', sync);
    };
  }, [isOpen]);
  const fileInputRef = useRef(null);

  // useCallback MUST be here — before the early return — or React throws #310
  const handleFileChange = useCallback(async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    const { base64, mimeType, name } = await compressImage(file);
    setScreenshot({ base64, mimeType, name, previewUrl });
  }, []);

  // ── Early return after ALL hooks — safe per Rules of Hooks ───────────────
  useEffect(() => { if (!isOpen || items.length === 0) return; const est = items.reduce((s, i) => s + (i.price || 0) * i.qty, 0); window.fbq?.('track', 'InitiateCheckout', { content_ids: items.map((i) => String(i.id)), content_type: 'product', num_items: items.reduce((s, i) => s + i.qty, 0), value: est, currency: 'BDT' }); }, [isOpen]);

  if (!isOpen) return null;

  const isDigitalOnly = items.length > 0 && items.every((i) => i.category === 'Gift Cards');
  const subtotal = items.reduce((sum, item) => sum + (item.price || 0) * item.qty, 0);
  const hasCustomPriceItems = items.some((item) => item.price === null || item.price === undefined);
  const isMidnightSlot = /midnight|12:00\s*am|12:01\s*am/i.test(form.deliverySlot || '');
  const baseDeliveryCharge = isDigitalOnly ? 0 : (isMidnightSlot ? 400 : 250);
  const isFlashOfferActive = flashRemainingMs > 0;
  const effectiveDeliveryCharge = isFlashOfferActive ? 0 : baseDeliveryCharge;
  const discountRate = (appliedCoupon === 'FIRST12' ? 0.12 : 0) + (isFlashOfferActive ? 0.02 : 0);
  const discountLabel = [
    appliedCoupon === 'FIRST12' ? 'FIRST12 (12%)' : '',
    isFlashOfferActive ? '15-Min Flash (+2% Extra)' : '',
  ].filter(Boolean).join(' + ');
  const discountAmount = Math.round(subtotal * discountRate);
  const payableSubtotal = Math.max(0, subtotal - discountAmount) + effectiveDeliveryCharge;

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponFeedback({ type: 'error', text: 'Please enter a promo code.' });
      return;
    }
    if (code === 'FIRST12') {
      setAppliedCoupon('FIRST12');
      setCouponInput('FIRST12');
      setCouponFeedback({ type: 'success', text: 'FIRST12 applied: Flat 12% off your first order!' });
    } else {
      setAppliedCoupon('');
      setCouponFeedback({ type: 'error', text: 'Invalid promo code. Use FIRST12 for 12% off.' });
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon('');
    setCouponInput('');
    setCouponFeedback({ type: '', text: '' });
  };
  const selectedOpt = PAYMENT_OPTS.find((p) => p.id === form.paymentMethod) || PAYMENT_OPTS[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!form.name.trim()) return 'Please enter your full name.';
    if (!form.phone.trim()) return 'Please enter your phone / WhatsApp number.';
    if (!isDigitalOnly && !form.area.trim()) return 'Please enter the delivery area / district.';
    if (!isDigitalOnly && !form.address.trim()) return 'Please enter the full delivery address.';
    if (!isDigitalOnly && !form.deliveryDate) return 'Please select a delivery date.';
    if (!screenshot) return 'Please upload a payment screenshot to confirm your order.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) { setError(validationError); return; }

    setError('');
    setSubmitting(true);
    const orderId = `MS-${Date.now().toString().slice(-6)}`;
    window.fbq?.('track', 'Purchase', { content_ids: items.map((i) => String(i.id)), content_type: 'product', num_items: items.reduce((s, i) => s + i.qty, 0), value: payableSubtotal, currency: 'BDT' });

    const payload = {
      orderId,
      name: form.name,
      phone: form.phone,
      area: isDigitalOnly ? 'Digital Delivery' : form.area,
      address: isDigitalOnly ? 'Instant WhatsApp / Email Delivery' : form.address,
      deliveryDate: isDigitalOnly ? 'Instant' : form.deliveryDate,
      deliverySlot: isDigitalOnly ? 'Instant Digital (5-15 mins)' : form.deliverySlot,
      message: form.message,
      paymentMethod: form.paymentMethod,
      trxId: form.trxId,
      screenshotBase64: screenshot?.base64 || '',
      screenshotMimeType: screenshot?.mimeType || '',
      screenshotName: screenshot?.name || '',
      customizationNotes: [
        ...getAllCustomizations().map((c) => `[${c.productName}] ${c.types.join(', ')}${c.note ? ' — ' + c.note : ''}`),
        (checkoutCustomTypes.length || checkoutCustomNote.trim())
          ? `[Checkout] ${checkoutCustomTypes.join(', ')}${checkoutCustomNote.trim() ? ' — ' + checkoutCustomNote.trim() : ''}`
          : '',
      ].filter(Boolean).join(' | '),
      customPhotos: [
        ...getAllCustomizations().flatMap((c) => (c.photos || []).map((p) => ({ productName: c.productName, name: p.name, mimeType: p.mimeType, base64: p.base64 }))),
        ...checkoutCustomPhotos.map((p) => ({ productName: 'Checkout', name: p.name, mimeType: p.mimeType, base64: p.base64 })),
      ],
      items: items.map((i) => ({ id: i.id, name: i.name, qty: i.qty, price: i.price, category: i.category })),
      subtotal: payableSubtotal,
      deliveryCharge: effectiveDeliveryCharge,
      flashOfferApplied: isFlashOfferActive,
      hasCustomPriceItems,
    };

    const whatsappUrl = buildWhatsAppLink(
      buildOrderWhatsAppMessage({ items, subtotal, hasCustomPriceItems, form, orderId })
    );

    if (GOOGLE_SCRIPT_URL) {
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        clearCustomizations();
        setOrderResult({ mode: 'sheets', orderId, whatsappUrl });
        onOrderComplete();
      } catch {
        setOrderResult({ mode: 'whatsapp-fallback', orderId, whatsappUrl });
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        onOrderComplete();
      } finally {
        setSubmitting(false);
      }
    } else {
      setOrderResult({ mode: 'whatsapp-fallback', orderId, whatsappUrl });
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setSubmitting(false);
      onOrderComplete();
    }
  };

  const handleDirectWhatsApp = () => {
    const validationError = (() => {
      if (!form.name.trim()) return 'Please enter your full name.';
      if (!form.phone.trim()) return 'Please enter your phone / WhatsApp number.';
      if (!form.area.trim()) return 'Please enter the delivery area / district.';
      if (!form.address.trim()) return 'Please enter the full delivery address.';
      if (!form.deliveryDate) return 'Please select a delivery date.';
      return '';
    })();
    if (validationError) { setError(validationError); return; }
    setError('');
    const orderId = `MS-${Date.now().toString().slice(-6)}`;
    window.fbq?.('track', 'Purchase', { content_ids: items.map((i) => String(i.id)), content_type: 'product', num_items: items.reduce((s, i) => s + i.qty, 0), value: payableSubtotal, currency: 'BDT' });
    const orderForm = appliedCoupon ? { ...form, message: [form.message, `Promo: ${appliedCoupon} (-${formatBDT(discountAmount)})`].filter(Boolean).join(' | ') } : form; window.open(buildWhatsAppLink(buildOrderWhatsAppMessage({ items, subtotal: payableSubtotal, hasCustomPriceItems, form: orderForm, orderId })), '_blank', 'noopener,noreferrer');
  };

  const handleResetAndClose = () => {
    setOrderResult(null);
    setError('');
    setScreenshot(null); setShowCheckoutCustomize(false); setCheckoutCustomTypes([]); setCheckoutCustomNote(''); setCheckoutCustomPhotos([]); setCouponInput(''); setAppliedCoupon(''); setCouponFeedback({ type: '', text: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-white shadow-2xl border border-borderLight">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-borderLight bg-white px-6 py-4">
          <h2 className="text-lg font-bold uppercase tracking-wide text-brand">
            {orderResult ? 'Order Confirmed' : 'Midnight Surprise Checkout'}
          </h2>
          <button type="button" onClick={handleResetAndClose} className="p-1 text-rich hover:text-brand" aria-label="Close checkout">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* ── Success Screen ── */}
        {orderResult ? (
          <div className="p-6 sm:p-8 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-[#459647]" />
            <h3 className="mt-3 text-xl font-bold text-[#1e1e1e]">
              Thank you! Order {orderResult.orderId} received
            </h3>
            <p className="mt-2 text-sm text-[#333333] max-w-md mx-auto">
              {orderResult.mode === 'sheets'
                ? 'Your order and payment screenshot have been logged. Our team will verify and confirm shortly. You can also send a quick WhatsApp message below.'
                : 'WhatsApp has been opened with your pre-filled order. Click below if it did not open automatically.'}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <a href={orderResult.whatsappUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] bg-[#25D366] px-6 text-sm font-bold uppercase tracking-wide text-white hover:opacity-90">
                <MessageCircle className="h-4 w-4" />
                <span>Send on WhatsApp</span>
              </a>
              <button type="button" onClick={handleResetAndClose}
                className="inline-flex h-11 items-center justify-center rounded-[4px] bg-brand px-6 text-sm font-bold uppercase tracking-wide text-white hover:bg-rich">
                Back to Store
              </button>
            </div>
              <div className="mt-4 pt-3 border-t border-neutral-100">
                <a
                  href="https://g.page/r/CQhbo92B1CizEAI/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-[#D81B4A] transition-colors"
                >
                  <span className="text-amber-500">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                  <span className="underline underline-offset-4">Review us on Google</span>
                </a>
              </div>
          </div>

        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">

            {/* Order Summary */}
            <div className="border border-borderLight bg-surfaceSoft p-4">
              <div className="flex items-center justify-between text-sm font-bold text-black">
                <span>Order Summary ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
                <span>{formatBDT(payableSubtotal)}</span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-[#333333]">
                {items.map((i) => (
                  <li key={i.id} className="flex justify-between gap-2">
                    <span className="truncate">{i.name} × {i.qty}</span>
                    <span className="shrink-0 font-semibold">{i.price ? formatBDT(i.price * i.qty) : 'Custom Quote'}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-2.5 space-y-1 border-t border-brand/15 pt-2 text-xs">
                <div className="flex justify-between text-rich">
                  <span>Items Subtotal</span>
                  <span>{formatBDT(subtotal)}</span>
                </div>
                <div className="flex justify-between text-rich">
                  <span>Delivery Charge ({isDigitalOnly ? 'Digital' : (isMidnightSlot ? 'Midnight Slot' : 'Regular Slot')})</span>
                  <span>
                    {isFlashOfferActive && baseDeliveryCharge > 0 ? (
                      <>
                        <span className="mr-1.5 line-through text-muted">{formatBDT(baseDeliveryCharge)}</span>
                        <span className="font-bold text-[#2e7d32]">FREE</span>
                      </>
                    ) : (
                      isDigitalOnly ? <span className="font-bold text-[#2e7d32]">FREE</span> : formatBDT(effectiveDeliveryCharge)
                    )}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between font-semibold text-[#2e7d32]">
                    <span>Discount ({discountLabel})</span>
                    <span>-{formatBDT(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-brand/15 pt-1.5 text-sm font-bold text-brand">
                  <span>Total Payable</span>
                  <span>{formatBDT(payableSubtotal)}</span>
                </div>
              </div>
              {isFlashOfferActive && (
                <div className="mt-2 flex items-center justify-between rounded bg-[#e8f5e9] px-2.5 py-1.5 text-[11px] font-bold text-[#2e7d32]">
                  <span>⚡ 15-Min Offer Active: Free Delivery + 2% Extra Off</span>
                  <span className="font-mono">{formatCountdown(flashRemainingMs)}</span>
                </div>
              )}
            </div>

            {/* Promo Code */}
            <div className="rounded-lg border border-dashed border-brand/35 bg-[#FFF9FA] p-3.5">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase text-brand mb-2">
                <Tag className="h-3.5 w-3.5" /> Promo Code (First Order 12% Off)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter FIRST12"
                  disabled={Boolean(appliedCoupon)}
                  className="h-9 flex-1 border border-borderLight bg-white px-3 text-sm font-mono uppercase focus:border-brand focus:outline-none disabled:bg-gray-100"
                />
                {appliedCoupon ? (
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="h-9 rounded-[4px] border border-brand px-3.5 text-xs font-bold uppercase text-brand hover:bg-brand hover:text-white transition-colors"
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="h-9 rounded-[4px] bg-brand px-4 text-xs font-bold uppercase text-white hover:bg-brand-hover transition-colors"
                  >
                    Apply
                  </button>
                )}
              </div>
              {couponFeedback.text && (
                <p className={`mt-1.5 text-xs font-semibold ${couponFeedback.type === 'success' ? 'text-[#2e7d32]' : 'text-red-600'}`}>
                  {couponFeedback.text}
                </p>
              )}
              {discountAmount > 0 && (
                <div className="mt-2.5 space-y-1 border-t border-brand/15 pt-2 text-xs">
                  <div className="flex justify-between text-muted">
                    <span>Original Subtotal</span>
                    <span className="line-through">{formatBDT(subtotal)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#2e7d32]">
                    <span>Discount ({appliedCoupon} - 12%)</span>
                    <span>-{formatBDT(discountAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-rich">
                    <span>Payable Total</span>
                    <span>{formatBDT(payableSubtotal)}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Customer Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">Customer Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="Your full name" required
                  className="h-10 w-full border border-borderLight px-3 text-sm focus:border-brand focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">Phone / WhatsApp *</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                  placeholder="01XXXXXXXXX" required
                  className="h-10 w-full border border-borderLight px-3 text-sm focus:border-brand focus:outline-none" />
              </div>
              {!isDigitalOnly && (<div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">Delivery Area / District *</label>
                <input type="text" name="area" value={form.area} onChange={handleChange}
                  placeholder="e.g. Mirpur, Dhaka or your district" required
                  className="h-10 w-full border border-borderLight px-3 text-sm focus:border-brand focus:outline-none" />
              </div>)}
              {!isDigitalOnly && (<div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">Delivery Date *</label>
                <input type="date" name="deliveryDate" value={form.deliveryDate} onChange={handleChange} required
                  className="h-10 w-full border border-borderLight px-3 text-sm focus:border-brand focus:outline-none" />
              </div>)}
            </div>

            {!isDigitalOnly && (<div>
              <label className="block text-xs font-bold uppercase text-[#333333] mb-1">Full Delivery Address *</label>
              <textarea name="address" rows={2} value={form.address} onChange={handleChange}
                placeholder="House/road/village, district, recipient name & phone if different" required
                className="w-full border border-borderLight p-3 text-sm focus:border-brand focus:outline-none" />
            </div>)}

            {!isDigitalOnly ? (<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">Delivery Time Slot</label>
                <select name="deliverySlot" value={form.deliverySlot} onChange={handleChange}
                  className="h-10 w-full border border-borderLight bg-white px-3 text-sm focus:border-brand focus:outline-none">
                  {DELIVERY_SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">Cake / Card Message</label>
                <input type="text" name="message" value={form.message} onChange={handleChange}
                  placeholder='"Happy Birthday! Wishing you endless joy."'
                  className="h-10 w-full border border-borderLight px-3 text-sm focus:border-brand focus:outline-none" />
              </div>
            </div>) : (
              <div className="rounded-lg border border-brand/20 bg-surfaceSoft p-3 text-xs text-rich">
                <strong className="text-brand">Instant Digital Delivery (0 BDT):</strong> Your gift card code will be sent to the WhatsApp number above within 5-15 minutes after payment verification.
              </div>
            )}

            <p className="text-xs leading-relaxed text-muted">
              Dhaka delivery: 2:00 PM–10:00 PM; 12:01 AM and express slots are subject to confirmation. For delivery elsewhere in Bangladesh, please provide the district and confirm availability and charges with us.
            </p>

            {/* ── Payment Method Selector ── */}
            {/* Customize Order & Attach Photos */}
            <div className="rounded-[4px] border border-brand/30 bg-surfaceSoft/60">
              <button
                type="button"
                onClick={() => setShowCheckoutCustomize((open) => !open)}
                className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-bold uppercase tracking-wide text-brand hover:bg-surfaceSoft transition-colors"
              >
                <span>
                  ✨ Customize Order / Attach Photos {(checkoutCustomPhotos.length + getAllCustomizations().reduce((s, c) => s + (c.photos?.length || 0), 0)) > 0 ? `(${checkoutCustomPhotos.length + getAllCustomizations().reduce((s, c) => s + (c.photos?.length || 0), 0)} attached)` : '(Optional)'}
                </span>
                <span className="text-sm leading-none">{showCheckoutCustomize ? '▲' : '▼'}</span>
              </button>

              {showCheckoutCustomize && (
                <div className="space-y-3 border-t border-brand/20 bg-white p-3.5 text-xs">
                  <p className="text-[11px] leading-relaxed text-muted">
                    Attach personal photos, Pinterest/design references, or screenshots to mix &amp; match packages. They are sent automatically with your order.
                  </p>

                  <div className="space-y-2">
                    {CHECKOUT_CUSTOM_MODES.map((mode) => {
                      const active = checkoutCustomTypes.includes(mode.title);
                      return (
                        <label
                          key={mode.id}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-[4px] border p-2.5 transition-colors ${active ? 'border-brand bg-surfaceSoft' : 'border-borderLight hover:border-brand/50'}`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() =>
                              setCheckoutCustomTypes((prev) =>
                                active ? prev.filter((t) => t !== mode.title) : [...prev, mode.title]
                              )
                            }
                            className="mt-0.5 h-4 w-4 shrink-0 accent-[#C8102E]"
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
                      <span className="font-semibold text-brand">
                        {uploadingCustomPhotos ? 'Optimizing photos...' : 'Click to attach photos or screenshots'}
                      </span>
                      <span className="text-[10px] text-muted">Personal photos, Pinterest designs, or package screenshots</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        disabled={uploadingCustomPhotos || checkoutCustomPhotos.length >= 6}
                        onChange={handleCheckoutPhotoUpload}
                        className="sr-only"
                      />
                    </label>

                    {checkoutCustomPhotos.length > 0 && (
                      <div className="mt-2.5 grid grid-cols-3 gap-2">
                        {checkoutCustomPhotos.map((photo, idx) => (
                          <div key={idx} className="relative overflow-hidden rounded-[4px] border border-borderLight bg-surfaceSoft">
                            <img src={photo.preview} alt={photo.name} className="h-16 w-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setCheckoutCustomPhotos((prev) => prev.filter((_, i) => i !== idx))}
                              className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/75 text-[10px] font-bold text-white hover:bg-brand"
                              aria-label="Remove photo"
                            >
                              ✕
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
                      value={checkoutCustomNote}
                      onChange={(event) => setCheckoutCustomNote(event.target.value)}
                      placeholder="Describe color changes, items to mix & match, or instructions for your attached photos..."
                      className="w-full rounded-[4px] border border-borderLight p-2.5 text-xs focus:border-brand focus:outline-none"
                    />
                  </label>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#333333] mb-2">Payment Method *</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PAYMENT_OPTS.map((opt) => (
                  <label key={opt.id}
                    className={`flex flex-col items-center justify-center gap-1 cursor-pointer border-2 rounded-lg py-3 px-2 text-center transition-all ${
                      form.paymentMethod === opt.id
                        ? 'border-brand bg-[#FFF5F6]'
                        : 'border-borderLight bg-white hover:border-brand/50'
                    }`}>
                    <input type="radio" name="paymentMethod" value={opt.id}
                      checked={form.paymentMethod === opt.id} onChange={handleChange} className="sr-only" />
                    <img src={opt.logo} alt={opt.label} className="h-8 w-8 object-contain rounded-md" />
                    <span className={`text-xs font-bold ${form.paymentMethod === opt.id ? 'text-brand' : 'text-rich'}`}>
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>

              {/* Payment details for selected method */}
              <PaymentDetails opt={selectedOpt} />

              <p className="mt-2 text-[11px] text-muted">
                Please send the exact amount first, then upload your payment screenshot below.
              </p>
            </div>

            {/* TrxID / Sender Number */}
            <div>
              <label className="block text-xs font-bold uppercase text-[#333333] mb-1">
                TrxID / Sender Number <span className="text-muted normal-case font-normal">(optional — helps verify faster)</span>
              </label>
              <input type="text" name="trxId" value={form.trxId} onChange={handleChange}
                placeholder="e.g. 8K3D9F2A or 01XXXXXXXXX"
                className="h-10 w-full border border-borderLight px-3 text-sm focus:border-brand focus:outline-none" />
            </div>

            {/* ── Screenshot Upload ── */}
            <div>
              <label className="block text-xs font-bold uppercase text-[#333333] mb-1">
                Payment Screenshot <span className="text-brand">*</span>{' '}
                <span className="text-muted normal-case font-normal">(required to confirm order)</span>
              </label>

              <div
                onClick={() => fileInputRef.current?.click()}
                className={`relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-5 transition-colors ${
                  screenshot ? 'border-brand bg-[#FFF5F6]' : 'border-borderLight bg-[#FAFAFA] hover:border-brand/50'
                }`}
              >
                {screenshot ? (
                  <div className="flex flex-col items-center gap-2 w-full">
                    <img src={screenshot.previewUrl} alt="Payment proof"
                      className="max-h-40 max-w-full rounded-md object-contain shadow" />
                    <span className="text-xs text-brand font-semibold">✓ Screenshot ready — click to change</span>
                  </div>
                ) : (
                  <>
                    <Upload className="h-8 w-8 text-muted" />
                    <span className="text-sm font-semibold text-rich">Click to upload screenshot</span>
                    <span className="text-xs text-muted">JPG, PNG, WEBP — auto-compressed before sending</span>
                  </>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
                  onChange={handleFileChange} />
              </div>
            </div>

            {/* ── Action Buttons ── */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button type="submit" disabled={submitting}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[4px] bg-brand text-sm font-bold uppercase tracking-wide text-white hover:bg-brand-hover disabled:opacity-60 transition-colors">
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Submitting Order…' : 'Place Order & Send Proof'}</span>
              </button>
              <button type="button" onClick={handleDirectWhatsApp}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[4px] bg-[#25D366] text-sm font-bold uppercase tracking-wide text-white hover:opacity-90 transition-opacity">
                <MessageCircle className="h-4 w-4" />
                <span>Order via WhatsApp</span>
              </button>
            </div>

          </form>
        )}
      </div>
    </div>
  );
}
