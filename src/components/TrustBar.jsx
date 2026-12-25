import { MapPin, Clock, Globe, Camera } from 'lucide-react';

export default function TrustBar() {
  const items = [
    {
      icon: MapPin,
      label: 'Nationwide Service',
      title: 'Serving Bangladesh Since 2020',
      desc: 'Direct branches in Dhaka, Chattogram & Sylhet plus nationwide delivery.',
    },
    {
      icon: Clock,
      label: 'Midnight & Urgent',
      title: 'Midnight Hour & Same-Day',
      desc: 'Guaranteed midnight surprises, daily 2 PM – 10 PM slots & urgent assistance.',
    },
    {
      icon: Globe,
      label: 'Order From Abroad',
      title: 'USA, UK, Canada & Global',
      desc: 'Easy bKash, bank & overseas payment options with WhatsApp support.',
    },
    {
      icon: Camera,
      label: '100% Peace of Mind',
      title: 'Photo Before Delivery',
      desc: 'We share real photos of your gift or delivery on WhatsApp before dispatch.',
    },
  ];

  return (
    <section className="border-b border-borderLight bg-surfaceSoft/60 py-8 md:py-10">
      <div className="mx-auto max-w-container px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-md border border-borderLight bg-white p-5 transition-colors hover:border-stone-300"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {item.label}
                  </p>
                </div>
                <h3 className="mt-2 font-serif text-base font-semibold text-rich">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
