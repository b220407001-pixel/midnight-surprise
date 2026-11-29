import { useEffect, useState } from 'react';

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

function FeedCard({ post }) {
  return (
    <a
      href={post.permalinkUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-borderLight bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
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
        <p className="mt-2 max-h-40 overflow-y-auto whitespace-pre-line text-xs leading-relaxed text-rich pr-1">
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
    <section id="facebook-updates" className="border-t border-borderLight bg-surfaceSoft/70 py-8 md:py-10">
      <div className="mx-auto max-w-container px-4">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-brand">Follow Along</span>
            <h2 className="mt-0.5 text-xl font-bold text-[#1e1e1e] md:text-2xl">Latest from Facebook</h2>
          </div>
          <a
            href={FACEBOOK_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-[4px] bg-[#1877F2] px-4 text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
          >
            See All on Facebook
          </a>
        </div>

        {status === 'loading' && (
          <div className="mt-5 rounded-xl border border-borderLight bg-white px-5 py-6 text-center text-xs text-muted">
            Loading latest updates...
          </div>
        )}

        {status === 'ready' && posts.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {posts.slice(0, 4).map((post) => <FeedCard key={post.id} post={post} />)}
          </div>
        )}

        {(status === 'error' || (status === 'ready' && posts.length === 0)) && (
          <div className="mt-5 rounded-xl border border-borderLight bg-white px-5 py-6 text-center text-xs text-muted">
            Our latest Facebook updates are available directly on the Midnight Surprise Page.
          </div>
        )}
      </div>
    </section>
  );
}