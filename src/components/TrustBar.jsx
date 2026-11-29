const TRUST_ITEMS = [
  ['Serving Bangladesh Since 2020', 'Dhaka, Chattogram & Sylhet branches'],
  ['Sharp 12:01 AM Delivery', 'Midnight & daytime surprise slots'],
  ['Nationwide & Abroad Orders', 'Courier & dedicated team delivery'],
  ['Photo Before Delivery', 'Quality confirmed on WhatsApp'],
];

export default function TrustBar() {
  return (
    <section className="border-y border-neutral-200 bg-neutral-50/70" aria-label="Why choose Midnight Surprise">
      <div className="mx-auto grid max-w-container grid-cols-2 gap-y-5 px-4 py-5 md:grid-cols-4 md:gap-y-0">
        {TRUST_ITEMS.map(([title, description]) => (
          <div key={title} className="border-l-2 border-red-600 pl-3">
            <h2 className="text-sm font-bold leading-tight text-rich">{title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
