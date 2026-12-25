import { Clock, ArrowRight } from 'lucide-react';

export default function Hero({ productCount = 0 }) {
  return (
    <section id="top">
      <div className="border-b border-borderLight bg-surfaceSoft">
        <div className="mx-auto flex max-w-container flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-1.5 text-center text-xs">
          <Clock className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
          <span className="font-medium text-rich/85">
            Daily delivery: 2:00 PM – 10:00 PM (৳250) · Midnight hour surprise delivery (৳400)
          </span>
        </div>
      </div>

      <div className="border-b border-borderLight bg-white">
        <div className="mx-auto max-w-container px-4 py-6 lg:py-8">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 lg:gap-10">
            <div className="order-2 flex flex-col justify-center md:order-1">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-brand" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Trusted Since 2020 · Order From Abroad
                </span>
              </div>

              <h1 className="mt-2.5 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-rich sm:text-4xl lg:text-[2.65rem]">
                Send Surprise Gifts{' '}
                <span className="italic text-brand">to Bangladesh.</span>
              </h1>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
                Artisanal cakes, fresh seasonal flowers, curated hampers, and urgent assistance delivered with care across Bangladesh.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#shop"
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-brand px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-hover"
                >
                  <span>Explore {productCount} Gifts</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="order-1 overflow-hidden rounded-lg border border-borderLight bg-surfaceSoft shadow-sm md:order-2">
              <img
                src="assets/brand/cover-banner.jpg"
                alt="Midnight Surprise gift delivery and celebration banner"
                className="block max-h-[360px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
