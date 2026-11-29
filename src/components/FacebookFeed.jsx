const FACEBOOK_PAGE_URL = 'https://www.facebook.com/surprise.midnight';
const FACEBOOK_PLUGIN_URL =
  'https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fsurprise.midnight&tabs=timeline&width=500&height=760&small_header=true&adapt_container_width=true&hide_cover=true&show_facepile=false';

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

        <div className="mx-auto mt-8 flex max-w-[500px] flex-col items-center gap-4">
          <div className="w-full overflow-hidden rounded-lg border border-borderLight bg-white shadow-sm">
            <iframe
              title="Recent posts from the Midnight Surprise Facebook Page"
              src={FACEBOOK_PLUGIN_URL}
              width="500"
              height="760"
              style={{ border: 'none', overflow: 'hidden', width: '100%', minHeight: '600px' }}
              scrolling="no"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <a
            href={FACEBOOK_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-[4px] bg-[#1877F2] px-5 py-3 text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
          >
            Follow us on Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
