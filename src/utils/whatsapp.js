export const WHATSAPP_NUMBER = '8801814790752';
export const WHATSAPP_DISPLAY = '+880 1814-790752';
export const FACEBOOK_URL = 'https://www.facebook.com/surprise.midnight';

export const CATEGORIES = ['All', 'Gifts', 'Combos', 'Flowers', 'Cakes', 'Sorry Gifts', 'Art & Crafts', 'Books', 'Sweets'];

export const PRODUCT_ADDONS = [
  { id: 'red-roses', name: 'Red Roses (6 pcs)', price: 350 },
  { id: 'foil-balloons', name: 'Foil Balloons & Ribbon', price: 250 },
  { id: 'greeting-card', name: 'Handwritten Greeting Card', price: 150 },
  { id: 'chocolate-box', name: 'Chocolate Box', price: 500 },
];

export const DHAKA_AREAS = [
  'Dhanmondi',
  'Gulshan',
  'Banani',
  'Baridhara',
  'Uttara',
  'Mirpur',
  'Mohammadpur',
  'Bashundhara R/A',
  'Baily Road / Ramna',
  'Motijheel / Paltan',
  'Kataban / Shahbagh',
  'Old Dhaka',
  'Badda / Rampura',
  'Khilgaon / Malibagh',
  'Wari / Jatrabari',
  'Other Dhaka Area',
];

export const DELIVERY_SLOTS = [
  'Afternoon (2:00 PM – 5:00 PM)',
  'Evening (5:00 PM – 9:00 PM)',
  'Night (9:00 PM – 12:00 midnight)',
  '12:01 AM Midnight Surprise (Dhaka, confirm availability)',
  'Express Same-Day (3–4 Hours, Dhaka; confirm availability)',
];

export const PAYMENT_METHODS = [
  { id: 'bKash', label: 'bKash' },
  { id: 'Nagad', label: 'Nagad' },
  { id: 'Cash on Delivery', label: 'Cash on Delivery' },
];

export function formatBDT(amount) {
  if (amount === null || amount === undefined) return 'Contact for price';
  return `৳${Number(amount).toLocaleString('en-BD')}`;
}

export function getDiscountPercent(price, originalPrice) {
  if (!price || !originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductInquiryMessage(product, {
  addOns = [], quantity = 1, totalPrice, message = '', deliveryDate = '',
  deliveryTime = '', deliveryArea = '', deliveryCharge = 0,
} = {}) {
  const basePrice = Number(product.price) || 0;
  const extrasPrice = addOns.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const total = totalPrice ?? (basePrice + extrasPrice) * quantity;
  const priceLine = product.price ? formatBDT(product.price) : 'Custom / Contact for price';
  return [
    'Hello Midnight Surprise! I would like to inquire / order:',
    `• Product: ${product.name} × ${quantity}`,
    `• Category: ${product.category}`,
    `• Base price: ${priceLine}`,
    addOns.length ? `• Add-ons: ${addOns.map((item) => item.name).join(', ')}` : '• Add-ons: None',
    message.trim() ? `• Cake / Card Message: ${message.trim()}` : null,
    deliveryDate ? `• Delivery Date: ${deliveryDate}` : null,
    deliveryTime ? `• Delivery Time Slot: ${deliveryTime}` : null,
    deliveryArea.trim() ? `• Delivery Area / District: ${deliveryArea.trim()}` : null,
    `• Delivery Charge: ${formatBDT(deliveryCharge)}`,
    `• Grand Total: ${formatBDT(total)} BDT`,
    '',
    'Please confirm delivery availability, timing, and charges for this location.',
  ].join('\n');
}

export function buildOrderWhatsAppMessage({ items, subtotal, hasCustomPriceItems, form, orderId }) {
  const lines = [
    '🎉 *New Order — Midnight Surprise*',
    orderId ? `Order Ref: ${orderId}` : null,
    '',
    '*Items:*',
    ...items.flatMap((item, idx) => {
      const unit = item.price ? formatBDT(item.price) : 'Contact for price';
      const lineTotal = item.price ? formatBDT(item.price * item.qty) : 'Custom Quote';
      return [
        `${idx + 1}. ${item.name} × ${item.qty} (${unit}) → ${lineTotal}`,
        item.selectedAddOns?.length
          ? `   Add-ons: ${item.selectedAddOns.map((addon) => addon.name).join(', ')}`
          : null,
      ].filter(Boolean);
    }),
    '',
    `*Subtotal:* ${formatBDT(subtotal)}${hasCustomPriceItems ? ' + custom-priced item(s)' : ''}`,
    '',
    '*Customer & Delivery Details:*',
    `• Name: ${form.name}`,
    `• Phone: ${form.phone}`,
    `• Delivery Area / District: ${form.area}`,
    `• Full Address: ${form.address}`,
    `• Delivery Date: ${form.deliveryDate}`,
    `• Delivery Slot: ${form.deliverySlot}`,
    `• Payment Method: ${form.paymentMethod}`,
    form.message ? `• Cake / Card Message: "${form.message}"` : null,
  ].filter(Boolean);

  return lines.join('\n');
}
