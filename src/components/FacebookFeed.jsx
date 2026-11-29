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
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md">
      <div className="relative h-36 w-full overflow-hidden bg-surfaceSoft">
        <img
          src="assets/brand/cover-banner.jpg"
          alt="Midnight Surprise Facebook cover"
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <span
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-white shadow"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
          </svg>
        </span>
      </div>

      <div className="relative flex flex-1 flex-col rounded-t-2xl bg-white px-5 pb-5 pt-3 -mt-3">
        <div className="flex items-start gap-3.5">
          <img
            src="assets/brand/logo.jpg"
            alt="Midnight Surprise logo"
            className="-mt-9 h-20 w-20 shrink-0 rounded-full border-4 border-white bg-white object-cover shadow-md"
          />
          <div className="min-w-0 pt-0.5">
            <h3 className="text-xl font-extrabold leading-tight text-rich">
              Midnight Surprise
            </h3>
            <p className="mt-1 text-xs text-muted">
              <strong className="font-bold text-rich">27.5K+</strong> followers
            </p>
          </div>
        </div>

        <p className="mt-3.5 text-xs leading-relaxed text-rich/85">
          We deliver pure happiness &mdash; fresh cakes, flowers, curated hampers &amp; surprises at the stroke of the midnight hour across Bangladesh.
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-rich/90">
          <span className="inline-flex items-center gap-1">
            <Store className="h-3.5 w-3.5 text-rich" /> Gift Shop
          </span>
          <span className="text-muted">&middot;</span>
          <span className="inline-flex items-center gap-1">
            <Phone className="h-3.5 w-3.5 text-rich" /> +880 1814-790752
          </span>
        </div>

        <a
          href={FACEBOOK_PAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-4"
        >
          <span className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#1877F2] text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-90">
            <UserPlus className="h-4 w-4" />
            <span>Follow</span>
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
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
        {post.imageUrl ? (
          <img
            src={post.imageUrl}
            alt="Midnight Surprise Facebook update"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-xs text-muted">
            Midnight Surprise
          </div>
        )}
        <span className="absolute left-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
          {post.type === 'reel' ? 'Reel' : 'Post'}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 text-left">
        <time dateTime={post.createdTime || undefined} className="text-[11px] font-semibold text-muted">
          {formatDate(post.createdTime)}
        </time>
        <p className="mt-2 max-h-36 overflow-y-auto whitespace-pre-line pr-1 text-xs leading-relaxed text-rich">
          {post.message || 'See this latest update from Midnight Surprise.'}
        </p>
        <span className="mt-auto pt-2.5 text-[11px] font-bold text-[#1877F2] group-hover:underline">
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
    <section id="facebook-updates" className="py-10 md:py-12">
      <div className="mx-auto max-w-container px-4">
        <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-brand">Follow Along</span>
            <h2 className="mt-0.5 text-xl font-bold text-rich md:text-2xl">Latest from Facebook</h2>
          </div>
          <a
            href={FACEBOOK_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-lg bg-[#1877F2] px-4 text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
          >
            See All on Facebook
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FacebookPageCard />

          {status === 'ready' && posts.slice(0, 3).map((post) => (
            <FeedCard key={post.id} post={post} />
          ))}

          {status === 'loading' && (
            <div className="flex items-center justify-center rounded-2xl bg-white p-6 text-xs text-muted shadow-sm sm:col-span-1 lg:col-span-3">
              Loading latest updates...
            </div>
          )}
        </div>
      </div>
    </section>
  );
}