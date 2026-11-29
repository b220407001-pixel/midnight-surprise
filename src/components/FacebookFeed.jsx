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
    <article className="overflow-hidden rounded-2xl border border-borderLight bg-white shadow-sm">
      {post.imageUrl ? (
        <img
          src={post.imageUrl}
          alt="Midnight Surprise Facebook update"
          className="aspect-[4/3] w-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center bg-neutral-100 px-6 text-center text-sm text-muted">
          Midnight Surprise
        </div>
      )}
      <div className="p-5 text-left">
        <div className="flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-wider text-muted">
          <span>{post.type === 'reel' ? 'Facebook Reel' : 'Facebook Post'}</span>
          <time dateTime={post.createdTime || undefined}>{formatDate(post.createdTime)}</time>
        </div>
        {post.message ? (
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-rich">{post.message}</p>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-muted">See this latest update from Midnight Surprise.</p>
        )}
        <a
          href={post.permalinkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-10 items-center rounded-[4px] bg-[#1877F2] px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
        >
          View on Facebook
        </a>
      </div>
    </article>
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
    <section id="facebook-updates" className="border-t border-borderLight bg-surfaceSoft py-12 md:py-16">
      <div className="mx-auto max-w-container px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand">Follow Along</span>
          <h2 className="mt-1.5 text-2xl font-bold text-[#1e1e1e] md:text-3xl">Latest from Facebook</h2>
          <p className="mt-2 text-sm text-muted">
            See our newest posts, reels, and updates from the Midnight Surprise Facebook Page.
          </p>
        </div>

        {status === 'loading' && (
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-borderLight bg-white px-6 py-10 text-center text-sm text-muted shadow-sm">
            Loading our latest Facebook updates…
          </div>
        )}

        {status === 'ready' && posts.length > 0 && (
          <div className="mx-auto mt-8 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => <FeedCard key={post.id} post={post} />)}
          </div>
        )}

        {(status === 'error' || (status === 'ready' && posts.length === 0)) && (
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-borderLight bg-white px-6 py-8 text-center shadow-sm">
            <p className="text-sm leading-relaxed text-muted">
              Our latest Facebook updates are available directly on the Midnight Surprise Page.
            </p>
            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-[4px] bg-[#1877F2] px-5 py-3 text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
            >
              Visit our Facebook Page
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
