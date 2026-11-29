const FACEBOOK_PAGE_URL = 'https://www.facebook.com/surprise.midnight';

export default function FacebookFeed() {
  return (
    <section id="facebook-updates" className="border-t border-borderLight bg-surfaceSoft py-12 md:py-16">
      <div className="mx-auto max-w-container px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand">Follow Along</span>
          <h2 className="mt-1.5 text-2xl font-bold text-[#1e1e1e] md:text-3xl">Latest from Facebook</h2>
          <p className="mt-2 text-sm text-muted">
            See our newest posts, reels, and updates from the Midnight Surprise Facebook Page.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-[500px]">
          <div className="overflow-hidden rounded-2xl border border-borderLight bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-borderLight px-5 py-4">
              <img
                src="assets/brand/logo.jpg"
                alt="Midnight Surprise Facebook Page"
                className="h-12 w-12 rounded-full border border-borderLight object-cover"
                loading="lazy"
              />
              <div className="min-w-0 text-left">
                <p className="truncate text-sm font-bold text-rich">Midnight Surprise</p>
                <p className="text-xs text-muted">Official Facebook Page</p>
              </div>
            </div>

            <div className="px-5 py-8 text-center sm:px-10 sm:py-10">
              <p className="text-sm leading-relaxed text-muted">
                Browse our latest delivered surprises, reels, customer moments, and seasonal updates directly on Facebook.
              </p>
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-[4px] bg-[#1877F2] px-5 py-3 text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
              >
                Visit our Facebook Page
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
