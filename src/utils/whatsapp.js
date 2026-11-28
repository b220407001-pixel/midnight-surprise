export const WHATSAPP_NUMBER = '8801814790752';
export const WHATSAPP_DISPLAY = '+880 1814-790752';
export const FACEBOOK_URL = 'https://www.facebook.com/surprise.midnight';

export const CATEGORIES = ['All', 'Gifts', 'Combos', 'Flowers', 'Balloons', 'Cakes'];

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
  '12:01 AM Midnight Surprise',
  'Express Same-Day (3–4 Hours, Dhaka)',
  'Afternoon (2:00 PM – 5:00 PM)',
  'Evening (6:00 PM – 9:00 PM)',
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

export function buildProductInquiryMessage(product) {
  const priceLine = product.price ? formatBDT(product.price) : 'Custom / Contact for price';
  return [
    'Hello Midnight Surprise! I would like to inquire / order:',
    `• Product: ${product.name}`,
    `• Category: ${product.category}`,
    `• Price: ${priceLine}`,
    '',
    'Please share availability and midnight delivery details in Dhaka.',
  ].join('\n');
}

export function buildOrderWhatsAppMessage({ items, subtotal, hasCustomPriceItems, form, orderId }) {
  const lines = [
    '🎉 *New Order — Midnight Surprise*',
    orderId ? `Order Ref: ${orderId}` : null,
    '',
    '*Items:*',
    ...items.map((item, idx) => {
      const unit = item.price ? formatBDT(item.price) : 'Contact for price';
      const lineTotal = item.price ? formatBDT(item.price * item.qty) : 'Custom Quote';
      return `${idx + 1}. ${item.name} × ${item.qty} (${unit}) → ${lineTotal}`;
    }),
    '',
    `*Subtotal:* ${formatBDT(subtotal)}${hasCustomPriceItems ? ' + custom-priced item(s)' : ''}`,
    '',
    '*Customer & Delivery Details:*',
    `• Name: ${form.name}`,
    `• Phone: ${form.phone}`,
    `• Dhaka Area: ${form.area}`,
    `• Full Address: ${form.address}`,
    `• Delivery Date: ${form.deliveryDate}`,
    `• Delivery Slot: ${form.deliverySlot}`,
    `• Payment Method: ${form.paymentMethod}`,
    form.message ? `• Cake / Card Message: "${form.message}"` : null,
  ].filter(Boolean);

  return lines.join('\n');
}
