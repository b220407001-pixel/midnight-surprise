export default function FounderSection() {
  return (
    <section id="about" className="border-b border-borderLight bg-white py-14 md:py-20">
      <div className="mx-auto max-w-container px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* LEFT — Founder delivery photo */}
          <div className="flex justify-center md:justify-end">
            <div className="relative overflow-hidden rounded-2xl shadow-xl border border-borderLight max-w-[340px] w-full">
              <img
                src="assets/brand/founder-delivery.webp"
                alt="Midnight Surprise founder delivering a birthday balloon and flower gift box on a scooter"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              {/* Small badge overlay */}
              <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-brand/90 backdrop-blur-sm px-3 py-2 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-white">
                  🛵 Midnight Delivery · Dhaka
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT — About text */}
          <div className="flex flex-col justify-center text-center md:text-left">
            {/* Section label */}
            <span className="inline-block mb-4 w-fit mx-auto md:mx-0 rounded-full bg-[#FFF5F6] border border-brand/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
              About Us
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-[2rem] font-bold leading-tight tracking-tight text-rich">
              Surprise Gifts Delivered at Midnight
            </h2>

            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-muted max-w-lg mx-auto md:mx-0">
              Midnight Surprise offers a unique gift delivery service, sending surprise gifts at
              12:01 AM on any occasion, from birthdays and anniversaries to apologies. We curate
              a wide range of packages, including cakes from luxury brands, flower bouquets,
              chocolate and snack baskets, decorations, perfumes, clothing, groceries, and fruit
              baskets. Customers can also customize their own gift packages to celebrate their
              loved ones.
            </p>

            {/* Stats row */}
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-sm mx-auto md:mx-0">
              <div className="rounded-lg border border-borderLight bg-[#FFF5F6] px-3 py-4 text-center">
                <p className="text-xl font-bold text-brand">500+</p>
                <p className="mt-0.5 text-xs text-muted">Orders Delivered</p>
              </div>
              <div className="rounded-lg border border-borderLight bg-[#FFF5F6] px-3 py-4 text-center">
                <p className="text-xl font-bold text-brand">12:01</p>
                <p className="mt-0.5 text-xs text-muted">AM Delivery</p>
              </div>
              <div className="rounded-lg border border-borderLight bg-[#FFF5F6] px-3 py-4 text-center">
                <p className="text-xl font-bold text-brand">89+</p>
                <p className="mt-0.5 text-xs text-muted">Gift Options</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
