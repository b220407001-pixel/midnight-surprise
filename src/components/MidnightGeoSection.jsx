import { useState } from 'react';

const FAQS = [
  {
    q: 'Does Midnight Surprise deliver birthday cakes and gifts at 12:00 AM in Dhaka?',
    a: 'Yes. Midnight Surprise specializes in 12:00 AM midnight delivery across Dhaka City. Place your order before 11:00 PM for same-night midnight delivery of cakes, flowers, perfumes, books, and gift combos.',
  },
  {
    q: 'Which areas of Dhaka are covered for midnight and urgent delivery?',
    a: 'We deliver across all major Dhaka areas including Dhanmondi, Gulshan, Banani, Uttara, Mirpur, Mohammadpur, Bashundhara R/A, Baily Road, Wari, Khilgaon, and surrounding zones.',
  },
  {
    q: 'What products can I order from Midnight Surprise?',
    a: 'You can order birthday cakes, fresh flower bouquets, Khazana Mithai daalas and gift combos, authentic perfumes for men and women, Humayun Ahmed & Bengali books, art & crafts, sorry gifts, and late-night food platters from our Food Cart.',
  },
  {
    q: 'How do I place an urgent or custom order?',
    a: 'Add items to your cart and checkout directly via WhatsApp, or message us anytime at +880 1814-790752 for instant confirmation and custom gift notes.',
  },
  {
    q: 'Can I include a personalized gift note with my delivery?',
    a: 'Yes. Use our Live Gift Card Preview button on the site to write your custom message in Midnight Gold, Romantic Rose, or Classic Cream style, and attach it directly to your WhatsApp order.',
  },
];

export default function MidnightGeoSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="midnight-guide-faq"
      className="mx-auto max-w-container border-t border-borderLight/70 px-4 py-10 md:py-12"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Rich Content Guide (#5) */}
        <article className="lg:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#c2185b]">
            Dhaka Midnight Gift Guide
          </p>
          <h2 className="mt-1.5 text-xl md:text-2xl font-bold text-[#1e1e1e]">
            Best Midnight Birthday &amp; Surprise Ideas in Dhaka
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#444]">
            Planning a last-minute 12:00 AM birthday surprise in Dhaka? Pair a fresh celebration
            cake with a flower bouquet, a signature perfume from our <strong>Men</strong> &amp;{' '}
            <strong>Gifts</strong> collection, or a classic Humayun Ahmed book from{' '}
            <strong>Books</strong>. For late-night cravings or group celebrations, explore our{' '}
            <strong>Food Cart</strong> featuring platters, biryani, and daily essentials.
          </p>
          <ul className="mt-4 space-y-1.5 text-xs text-[#555]">
            <li>&#10003; Same-night 12:00 AM delivery across Dhaka City (since 2020)</li>
            <li>&#10003; Direct WhatsApp confirmation at +880 1814-790752</li>
            <li>&#10003; Custom gift notes &amp; curated combos for every budget</li>
          </ul>
        </article>

        {/* Interactive FAQ Accordion (#2) */}
        <div className="lg:col-span-7">
          <h2 className="text-xl md:text-2xl font-bold text-[#1e1e1e]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 divide-y divide-borderLight/70 rounded-2xl border border-borderLight bg-white">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="p-4">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-[#1e1e1e]"
                  >
                    <span>{item.q}</span>
                    <span className="shrink-0 text-base text-[#c2185b]">
                      {isOpen ? '\u2212' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#555]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}