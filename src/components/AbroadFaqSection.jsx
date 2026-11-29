import { useState } from 'react';

const FAQS = [
  {
    q: 'Can I send gifts to Bangladesh from the USA, UK, Canada, Australia, or UAE?',
    a: 'Yes. You can order effortlessly from anywhere in the world through our website or WhatsApp (+880 1814-790752). We curate and deliver fresh cakes, flowers, and custom hampers directly to your loved ones across Bangladesh.',
  },
  {
    q: 'Which cities and areas do you deliver to?',
    a: 'We deliver directly in Dhaka City, Chattogram, and Sylhet (same-day branch delivery \u09F3999). For all other districts across Bangladesh, we offer 1-3 day nationwide delivery (by courier), or same-day delivery by covering a team member\'s round-trip travel cost.',
  },
  {
    q: 'How do daily and midnight hour delivery slots work?',
    a: 'In Dhaka, daily delivery runs from 2:00 PM to 10:00 PM (\u09F3250), and surprise delivery at the stroke of the midnight hour is \u09F3400. Same-day delivery in Chattogram and Sylhet is \u09F3999.',
  },
  {
    q: 'How can I pay when ordering from abroad?',
    a: 'We support bKash, local bank transfers, and convenient global payment options for customers ordering from abroad. Tap "Order via WhatsApp" on any gift and our team will share the quickest payment option for your country.',
  },
  {
    q: 'Will I receive photo confirmation before delivery?',
    a: 'Yes. We send photos of your customized cake, floral bouquet, or gift hamper on WhatsApp before dispatch so you can verify quality with complete peace of mind\u2014even from miles away.',
  },
];

export default function AbroadFaqSection() {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <section id="abroad-faq" className="border-t border-neutral-200 bg-neutral-50/60 py-8 sm:py-10">
      <div className="mx-auto max-w-container px-4">
        <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">
              Order From Abroad &middot; Global Gifting FAQ
            </span>
            <h2 className="mt-2 text-xl font-bold text-neutral-900 sm:text-2xl">
              Sending Gifts to Bangladesh From Overseas?
            </h2>
          </div>
          <a
            href="https://wa.me/8801814790752?text=Hi%20Midnight%20Surprise%2C%20I%20would%20like%20to%20send%20a%20gift%20to%20Bangladesh%20from%20abroad."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-brand px-4 text-xs font-bold text-white transition hover:bg-brand-hover"
          >
            Chat on WhatsApp &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2">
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
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <span className="text-sm font-bold text-neutral-900">
                    {item.q}
                  </span>
                  <span className="shrink-0 text-base font-bold text-brand">
                    {isOpen ? '\u2212' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-neutral-100 px-4 py-3 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}