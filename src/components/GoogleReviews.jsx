import React, { useEffect, useRef, useState } from 'react';

const REVIEW_URL = 'https://g.page/r/CQhbo92B1CizEAI/review';
const WIDGET_ID = 'featurable-8b70865a-0f5d-467a-84b5-72172dd29692';
const SCRIPT_SRC = 'https://featurable.com/assets/bundle.js';

export default function GoogleReviews() {
  const widgetRef = useRef(null);
  const [hasRealReviews, setHasRealReviews] = useState(false);

  useEffect(() => {
    const el = widgetRef.current;
    const checkReviews = () => {
      if (!el) return;
      const text = (el.textContent || '').trim();
      const isDummy = /EXAMPLE REVIEW/i.test(text);
      setHasRealReviews(text.length > 40 && !isDummy);
    };

    const observer = new MutationObserver(checkReviews);
    if (el) observer.observe(el, { childList: true, subtree: true, characterData: true });

    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const s = document.createElement('script');
      s.src = SCRIPT_SRC;
      s.defer = true;
      s.charset = 'UTF-8';
      document.body.appendChild(s);
    } else {
      checkReviews();
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="mx-auto max-w-5xl px-4 py-3.5">
      <div className="rounded-md border border-borderLight bg-surfaceSoft/70 px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-borderLight bg-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/>
                <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/>
                <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"/>
                <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.1 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/>
              </svg>
            </div>
            <div>
              <h2 className="font-serif text-base font-semibold text-rich md:text-lg">Google Customer Reviews</h2>
              <p className="text-xs text-muted">
                {hasRealReviews
                  ? 'Verified reviews from Midnight Surprise customers on Google'
                  : 'Verified on Google · Ordered from us? Be among the first to leave a Google review'}
              </p>
            </div>
          </div>

          <a
            href={REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-rich/20 bg-white px-4 py-2 text-xs font-semibold text-rich transition-colors hover:border-brand hover:bg-brand hover:text-white"
          >
            <span className="text-amber-500">&#9733;</span>
            <span>Write a Google Review</span>
          </a>
        </div>

        <div
          ref={widgetRef}
          id={WIDGET_ID}
          data-featurable-async=""
          className={hasRealReviews ? 'mt-4 border-t border-borderLight pt-4' : 'hidden'}
        />
      </div>
    </section>
  );
}
