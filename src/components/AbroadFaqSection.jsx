import { useState } from 'react';

const FAQS = [
  {
    "q": "Can I send gifts to Bangladesh from the USA, UK, Canada, Australia, or UAE?",
    "a": "Yes. You can order effortlessly from anywhere in the world through our website or WhatsApp (+880 1814-790752). We curate and deliver fresh cakes, flowers, and custom hampers directly to your loved ones across Bangladesh."
  },
  {
    "q": "Which cities and areas do you deliver to?",
    "a": "We operate dedicated branches in Dhaka, Chattogram, and Sylhet for direct and midnight surprise deliveries. For other districts across Bangladesh, we arrange nationwide delivery via courier or dedicated team members depending on the product type."
  },
  {
    "q": "How do 12:01 AM midnight and daily delivery slots work?",
    "a": "In Dhaka, daily delivery runs from 2:00 PM to 10:00 PM (BDT 250) and at the stroke of the midnight hour midnight surprise delivery is BDT 400. Delivery timings and charges for Chattogram, Sylhet, and nationwide locations are confirmed on WhatsApp when placing your order."
  },
  {
    "q": "How can I pay when ordering from abroad?",
    "a": "We support bKash, local bank transfers, and convenient global payment options for customers ordering from abroad. Tap \"Order via WhatsApp\" on any gift and our team will share the quickest payment option for your country."
  },
  {
    "q": "Will I receive photo confirmation before delivery?",
    "a": "Yes. We send photos of your customized cake, floral bouquet, or gift hamper on WhatsApp before dispatch so you can verify quality with complete peace of mind—even from miles away."
  }
];

export default function AbroadFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="abroad-faq" className="border-t border-neutral-200 bg-neutral-50/60 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-600">
            Order From Abroad · Global Gifting FAQ
          </span>
          <h2 className="mt-3 text-2xl font-bold text-neutral-900 sm:text-3xl">
            Sending Gifts to Bangladesh From Overseas?
          </h2>
          <p className="mt-2 text-sm text-neutral-600 sm:text-base">
            Fast, reliable delivery across Dhaka, Chattogram, Sylhet &amp; nationwide—whether you are in the USA, UK, Canada, Australia, UAE, or Europe.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-bold text-neutral-900 sm:text-base">
                    {item.q}
                  </span>
                  <span className="shrink-0 text-lg font-bold text-red-600">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-neutral-100 px-5 py-4 text-sm leading-relaxed text-neutral-600">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://wa.me/8801814790752?text=Hi%20Midnight%20Surprise%2C%20I%20would%20like%20to%20send%20a%20gift%20to%20Bangladesh%20from%20abroad."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            Chat on WhatsApp for Overseas Orders →
          </a>
        </div>
      </div>
    </section>
  );
}
