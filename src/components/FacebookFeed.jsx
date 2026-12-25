import { useEffect, useState } from 'react';
import { Phone, Store, UserPlus } from 'lucide-react';

const FACEBOOK_PAGE_URL = 'https://www.facebook.com/surprise.midnight';
const FEED_ENDPOINT = import.meta.env.VITE_FACEBOOK_API_URL || '/api/facebook-feed';

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-BD', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function FacebookPageCard() {
  return (
    <div className="flex flex-col overflow-hidden rounded-md border border-borderLight bg-white">
      <div className="relative h-36 w-full overflow-hidden bg-surfaceSoft">
        <img
          src="assets/brand/cover-banner.jpg"
          alt="Midnight Surprise Facebook cover"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="relative flex flex-1 flex-col bg-white px-5 pb-5 pt-3">
        <div className="flex items-start gap-3.5">
          <img
            src="assets/brand/logo.jpg"
            alt="Midnight Surprise logo"
            className="-mt-10 h-16 w-16 shrink-0 rounded-full border-2 border-white bg-white object-cover shadow-sm"
          />
          <div className="min-w-0 pt-0.5">
            <h3 className="font-serif text-lg font-semibold leading-tight text-rich">
              Midnight Surprise
            </h3>
            <p className="mt-0.5 text-xs text-muted">
              <strong className="font-semibold text-rich">77K+</strong> followers
            </p>
          </div>
        </div>

        <p className="mt-3.5 text-xs leading-relaxed text-muted">
          We deliver pure happiness &mdash; fresh cakes, flowers, curated hampers &amp; surprises at the stroke of the midnight hour across Bangladesh.
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-rich/85">
          <span className="inline-flex items-center gap-1">
            <Store className="h-3.5 w-3.5 text-muted" /> Gift Shop
          </span>
          <span className="text-muted">&middot;</span>
          <span className="inline-flex items-center gap-1">
            <Phone className="h-3.5 w-3.5 text-muted" /> +880 1814-790752
          </span>
        </div>

        <a
          href={FACEBOOK_PAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-4"
        >
          <span className="flex h-9 w-full items-center justify-center gap-2 rounded-md border border-rich/20 bg-white text-xs font-semibold uppercase tracking-wider text-rich transition-colors hover:border-brand hover:bg-brand hover:text-white">
            <UserPlus className="h-3.5 w-3.5" />
            <span>Follow on Facebook</span>
          </span>
        </a>
      </div>
    </div>
  );
}

function FeedCard({ post }) {
  return (
    <a
      href={post.permalinkUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-md border border-borderLight bg-white transition-all hover:border-stone-300"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-surfaceSoft">
        {post.imageUrl ? (
          <img
            src={post.imageUrl}
            alt="Midnight Surprise Facebook update"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-xs text-muted">
            Midnight Surprise
          </div>
        )}
        <span className="absolute left-2.5 top-2.5 rounded bg-rich/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          {post.type === 'reel' ? 'Reel' : 'Post'}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 text-left">
        <time dateTime={post.createdTime || undefined} className="text-[11px] font-medium text-muted">
          {formatDate(post.createdTime)}
        </time>
        <p className="mt-2 max-h-36 overflow-y-auto whitespace-pre-line pr-1 text-xs leading-relaxed text-rich/85">
          {post.message || 'See this latest update from Midnight Surprise.'}
        </p>
        <span className="mt-auto pt-2.5 text-[11px] font-semibold text-brand group-hover:underline">
          View on Facebook &rarr;
        </span>
      </div>
    </a>
  );
}

export default function FacebookFeed() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();

    fetch(FEED_ENDPOINT, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Feed request failed');
        return response.json();
      })
      .then((payload) => {
        setPosts(Array.isArray(payload.posts) ? payload.posts : []);
        setStatus('ready');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="facebook-updates" className="border-t border-borderLight bg-surfaceSoft/50 py-10 md:py-14">
      <div className="mx-auto max-w-container px-4">
        <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">Follow Along</span>
            <h2 className="mt-1 font-serif text-xl font-semibold text-rich md:text-2xl">Latest from Facebook</h2>
          </div>
          <a
            href={FACEBOOK_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-md border border-borderLight bg-white px-4 text-xs font-semibold uppercase tracking-wider text-rich transition-colors hover:border-rich"
          >
            See All on Facebook
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FacebookPageCard />

          {(status !== 'ready' || posts.length === 0) && (
          <div className="flex flex-col justify-center rounded-md border border-borderLight bg-white p-6 md:p-8 sm:col-span-1 lg:col-span-3">
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">Customizable Surprise Packages</p>
            <h3 className="mb-3 font-serif text-xl font-semibold text-rich md:text-2xl">Fully Customizable Gifts &amp; Personal Shopping</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted">
              Every package at Midnight Surprise can be tailored to your preference&mdash;change the design, shape, or color anytime (package item quantities remain fixed). Mix and match items across different packages into one custom combo, send us a reference design from any other shop to recreate, or have our team shop from your preferred store and add those items directly into your surprise combo.
            </p>
            <ul className="space-y-1.5 text-sm text-rich/85">
              <li>&#10003; Change design, shape &amp; color on any package (fixed quantities)</li>
              <li>&#10003; Mix &amp; match items from different packages into a custom combo</li>
              <li>&#10003; Recreate any shop&apos;s design or add items shopped from your favorite store</li>
            </ul>
          </div>
        )}
        {status === 'ready' && posts.slice(0, 3).map((post) => (
            <FeedCard key={post.id} post={post} />
          ))}

          {status === 'loading' && (
            <div className="flex items-center justify-center rounded-md border border-borderLight bg-white p-6 text-xs text-muted sm:col-span-1 lg:col-span-3">
              Loading latest updates...
            </div>
          )}
        </div>
      </div>
    </section>
  );
}