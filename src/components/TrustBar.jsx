export default function TrustBar() {
  const items = [
    {
      label: 'NATIONWIDE SERVICE',
      title: 'Serving Bangladesh Since 2020',
      desc: 'Direct branches in Dhaka, Chattogram & Sylhet plus nationwide delivery.',
      accent: 'border-t-red-600 bg-white'
    },
    {
      label: 'MIDNIGHT & URGENT',
      title: 'Sharp 12:01 AM & Same-Day',
      desc: 'Guaranteed midnight surprises, daily 2 PM – 10 PM slots & urgent assistance.',
      accent: 'border-t-neutral-900 bg-white'
    },
    {
      label: 'ORDER FROM ABROAD',
      title: 'USA, UK, Canada & Global',
      desc: 'Easy bKash, bank & overseas payment options with WhatsApp support.',
      accent: 'border-t-red-600 bg-white'
    },
    {
      label: '100% PEACE OF MIND',
      title: 'Photo Before Delivery',
      desc: 'We share real photos of your gift or delivery on WhatsApp before dispatch.',
      accent: 'border-t-neutral-900 bg-white'
    }
  ];

  return (
    <section className="border-y border-neutral-100 bg-neutral-50/80 py-6">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.title}
              className={`rounded-2xl border border-neutral-200/80 border-t-4 ${item.accent} p-4 shadow-sm transition hover:shadow-md`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-red-600">
                {item.label}
              </p>
              <h3 className="mt-1 text-sm font-bold text-neutral-900 sm:text-base">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
