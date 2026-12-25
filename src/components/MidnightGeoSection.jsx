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

const OVERSEAS_FAQS = [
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

export default function MidnightGeoSection() {
  const [openIdx, setOpenIdx] = useState(null);
  const [faqTab, setFaqTab] = useState('dhaka');

  return (
    <section
      id="midnight-guide-faq"
      className="mx-auto max-w-container border-t border-borderLight px-4 py-10 md:py-14"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Rich Content Guide (#5) */}
        <article className="rounded-md border border-borderLight bg-white p-5 lg:col-span-5">
          <div className="mb-1 flex items-center justify-between gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Quick Price Guide</p>
            <span className="text-[11px] font-medium text-muted">Min. &#2547;1,500 (Dhaka)</span>
          </div>
          <h2 className="mb-3.5 font-serif text-lg font-semibold text-rich md:text-xl">Birthday Gift Price Guide (BD)</h2>
          <div className="grid grid-cols-2 gap-2 text-[11px] leading-tight">
            <div className="rounded border border-borderLight bg-surfaceSoft px-3 py-2.5">
              <div className="font-medium text-rich">Cakes (500g / 1Kg)</div>
              <div className="mt-0.5 font-semibold text-brand">&#2547;1,500 &ndash; &#2547;6,500+</div>
            </div>
            <div className="rounded border border-borderLight bg-surfaceSoft px-3 py-2.5">
              <div className="font-medium text-rich">Flower Box / Bouquet</div>
              <div className="mt-0.5 font-semibold text-brand">&#2547;1,200 &ndash; &#2547;8,500+</div>
            </div>
            <div className="rounded border border-borderLight bg-surfaceSoft px-3 py-2.5">
              <div className="font-medium text-rich">Chocolate &amp; Hampers</div>
              <div className="mt-0.5 font-semibold text-brand">&#2547;2,000 &ndash; &#2547;12,000+</div>
            </div>
            <div className="rounded border border-borderLight bg-surfaceSoft px-3 py-2.5">
              <div className="font-medium text-rich">Balloon Bouquet</div>
              <div className="mt-0.5 font-semibold text-brand">&#2547;2,200 &ndash; &#2547;7,000+</div>
            </div>
            <div className="rounded border border-borderLight bg-surfaceSoft px-3 py-2.5">
              <div className="font-medium text-rich">Teddy &amp; Photo Frame</div>
              <div className="mt-0.5 font-semibold text-brand">&#2547;900 &ndash; &#2547;6,000+</div>
            </div>
            <div className="rounded border border-borderLight bg-surfaceSoft px-3 py-2.5">
              <div className="font-medium text-rich">Watch &amp; Perfume</div>
              <div className="mt-0.5 font-semibold text-brand">&#2547;1,600 &ndash; &#2547;13,000</div>
            </div>
            <div className="rounded border border-borderLight bg-surfaceSoft px-3 py-2.5">
              <div className="font-medium text-rich">Wallet, Shirt &amp; Nivea</div>
              <div className="mt-0.5 font-semibold text-brand">&#2547;1,200 &ndash; &#2547;6,000</div>
            </div>
            <div className="rounded border border-borderLight bg-surfaceSoft px-3 py-2.5">
              <div className="font-medium text-rich">Digital Gift Cards</div>
              <div className="mt-0.5 font-semibold text-brand">&#2547;1,570 &ndash; &#2547;10,990</div>
            </div>
          </div>
          <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-borderLight pt-3 text-[11px] font-medium">
            <a href="/birthday-gifts-dhaka/" className="rounded border border-borderLight bg-surfaceSoft px-2.5 py-1 text-rich transition-colors hover:border-brand hover:bg-brand hover:text-white">Birthday Gifts Dhaka</a>
            <a href="/midnight-delivery-dhaka/" className="rounded border border-borderLight bg-surfaceSoft px-2.5 py-1 text-rich transition-colors hover:border-brand hover:bg-brand hover:text-white">12 AM Delivery</a>
            <a href="/send-gifts-from-abroad/" className="rounded border border-borderLight bg-surfaceSoft px-2.5 py-1 text-rich transition-colors hover:border-brand hover:bg-brand hover:text-white">From Abroad</a>
          </div>
        </article>

        {/* Interactive FAQ Accordion (#2) */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-semibold text-rich md:text-2xl">
              Frequently Asked Questions
            </h2>
            <div className="inline-flex rounded-md border border-borderLight bg-surfaceSoft p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => { setFaqTab('dhaka'); setOpenIdx(null); }}
                className={`rounded px-3 py-1.5 transition ${faqTab === 'dhaka' ? 'bg-white text-rich shadow-xs' : 'text-muted hover:text-rich'}`}
              >
                Dhaka Delivery
              </button>
              <button
                type="button"
                onClick={() => { setFaqTab('overseas'); setOpenIdx(null); }}
                className={`rounded px-3 py-1.5 transition ${faqTab === 'overseas' ? 'bg-white text-rich shadow-xs' : 'text-muted hover:text-rich'}`}
              >
                From Overseas
              </button>
            </div>
          </div>
          <div className="mt-4 divide-y divide-borderLight rounded-md border border-borderLight bg-white">
            {(faqTab === 'dhaka' ? FAQS : OVERSEAS_FAQS).map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="p-4">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-rich"
                  >
                    <span>{item.q}</span>
                    <span className="shrink-0 text-base text-brand">
                      {isOpen ? '\u2212' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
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