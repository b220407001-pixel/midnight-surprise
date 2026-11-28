import { useState } from 'react';
import { X, MessageCircle, CheckCircle2, Send, AlertCircle } from 'lucide-react';
import {
  DHAKA_AREAS,
  DELIVERY_SLOTS,
  PAYMENT_METHODS,
  formatBDT,
  buildWhatsAppLink,
  buildOrderWhatsAppMessage,
} from '../utils/whatsapp';

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

function getDefaultDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function CheckoutModal({ isOpen, onClose, items, onOrderComplete }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    area: DHAKA_AREAS[0],
    address: '',
    deliveryDate: getDefaultDate(),
    deliverySlot: DELIVERY_SLOTS[0],
    message: '',
    paymentMethod: 'bKash',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [orderResult, setOrderResult] = useState(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + (item.price || 0) * item.qty, 0);
  const hasCustomPriceItems = items.some((item) => item.price === null || item.price === undefined);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!form.name.trim()) return 'Please enter your full name.';
    if (!form.phone.trim()) return 'Please enter your phone / WhatsApp number.';
    if (!form.address.trim()) return 'Please enter your full Dhaka delivery address.';
    if (!form.deliveryDate) return 'Please select a delivery date.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setSubmitting(true);
    const orderId = `MS-${Date.now().toString().slice(-6)}`;

    const payload = {
      orderId,
      ...form,
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        qty: i.qty,
        price: i.price,
        category: i.category,
      })),
      subtotal,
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
      // Graceful fallback to WhatsApp if VITE_GOOGLE_SCRIPT_URL is not configured yet
      setOrderResult({ mode: 'whatsapp-fallback', orderId, whatsappUrl });
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setSubmitting(false);
      onOrderComplete();
    }
  };

  const handleDirectWhatsApp = () => {
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    const orderId = `MS-${Date.now().toString().slice(-6)}`;
    const url = buildWhatsAppLink(
      buildOrderWhatsAppMessage({ items, subtotal, hasCustomPriceItems, form, orderId })
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleResetAndClose = () => {
    setOrderResult(null);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-white shadow-2xl border border-borderLight">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-borderLight bg-white px-6 py-4">
          <h2 className="text-lg font-bold uppercase tracking-wide text-brand">
            {orderResult ? 'Order Confirmed' : 'Midnight Surprise Checkout'}
          </h2>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="p-1 text-rich hover:text-brand"
            aria-label="Close checkout"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {orderResult ? (
          <div className="p-6 sm:p-8 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-[#459647]" />
            <h3 className="mt-3 text-xl font-bold text-[#1e1e1e]">
              Thank you! Order {orderResult.orderId} received
            </h3>
            <p className="mt-2 text-sm text-[#333333] max-w-md mx-auto">
              {orderResult.mode === 'sheets'
                ? 'Your order has been logged and our team has been notified. You can also send a quick confirmation on WhatsApp below.'
                : 'WhatsApp has been opened with your pre-filled order summary. Click below if the WhatsApp window did not open automatically.'}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={orderResult.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] bg-[#25D366] px-6 text-sm font-bold uppercase tracking-wide text-white hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex h-11 items-center justify-center rounded-[4px] bg-brand px-6 text-sm font-bold uppercase tracking-wide text-white hover:bg-rich"
              >
                Back to Store
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Order Summary Box */}
            <div className="border border-borderLight bg-surfaceSoft p-4">
              <div className="flex items-center justify-between text-sm font-bold text-black">
                <span>Order Summary ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
                <span>{formatBDT(subtotal)}</span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-[#333333]">
                {items.map((i) => (
                  <li key={i.id} className="flex justify-between gap-2">
                    <span className="truncate">
                      {i.name} × {i.qty}
                    </span>
                    <span className="shrink-0 font-semibold">
                      {i.price ? formatBDT(i.price * i.qty) : 'Custom Quote'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {error && (
              <div className="flex items-center gap-2 border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="h-10 w-full border border-borderLight px-3 text-sm focus:border-brand focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="01XXXXXXXXX"
                  required
                  className="h-10 w-full border border-borderLight px-3 text-sm focus:border-brand focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">
                  Dhaka Delivery Area *
                </label>
                <select
                  name="area"
                  value={form.area}
                  onChange={handleChange}
                  className="h-10 w-full border border-borderLight bg-white px-3 text-sm focus:border-brand focus:outline-none"
                >
                  {DHAKA_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">
                  Delivery Date *
                </label>
                <input
                  type="date"
                  name="deliveryDate"
                  value={form.deliveryDate}
                  onChange={handleChange}
                  required
                  className="h-10 w-full border border-borderLight px-3 text-sm focus:border-brand focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#333333] mb-1">
                Full Delivery Address (House, Road, Flat, Landmark) *
              </label>
              <textarea
                name="address"
                rows={2}
                value={form.address}
                onChange={handleChange}
                placeholder="House #, Road #, Block/Sector, Recipient name & phone if different"
                required
                className="w-full border border-borderLight p-3 text-sm focus:border-brand focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">
                  Delivery Time Slot
                </label>
                <select
                  name="deliverySlot"
                  value={form.deliverySlot}
                  onChange={handleChange}
                  className="h-10 w-full border border-borderLight bg-white px-3 text-sm focus:border-brand focus:outline-none"
                >
                  {DELIVERY_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#333333] mb-1">
                  Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {PAYMENT_METHODS.map((pm) => (
                    <label
                      key={pm.id}
                      className={`flex h-10 cursor-pointer items-center justify-center border text-xs font-bold transition-colors ${
                        form.paymentMethod === pm.id
                          ? 'border-brand bg-brand text-white'
                          : 'border-borderLight bg-white text-rich hover:border-brand'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={pm.id}
                        checked={form.paymentMethod === pm.id}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span>{pm.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#333333] mb-1">
                Custom Cake / Card Message (Optional)
              </label>
              <input
                type="text"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder='e.g. "Happy Birthday! Wishing you endless joy."'
                className="h-10 w-full border border-borderLight px-3 text-sm focus:border-brand focus:outline-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[4px] bg-brand text-sm font-bold uppercase tracking-wide text-white hover:bg-rich disabled:opacity-60 transition-colors"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Submitting Order...' : 'Place Order'}</span>
              </button>

              <button
                type="button"
                onClick={handleDirectWhatsApp}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[4px] bg-[#25D366] text-sm font-bold uppercase tracking-wide text-white hover:opacity-90 transition-opacity"
              >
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
