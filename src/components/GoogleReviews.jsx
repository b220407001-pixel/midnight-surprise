import React, { useEffect, useState } from 'react';

const REVIEW_URL = 'https://g.page/r/CQhbo92B1CizEAI/review';
const API_URL = 'https://midnight-surprise.vercel.app/api/google-reviews';

export default function GoogleReviews() {
  const [data, setData] = useState({ rating: null, total: 0, reviews: [] });

  useEffect(() => {
    let active = true;
    fetch(API_URL)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (active && json && Array.isArray(json.reviews)) {
          setData(json);
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  return (
    <section className="max-w-5xl mx-auto px-4 pt-6 pb-2">
      <div className="rounded-2xl bg-white p-5 md:p-6 shadow-sm border border-[#F5DCE3]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[#FDF2F5] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/>
                <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/>
                <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"/>
                <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.1 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base md:text-lg font-bold text-neutral-900">Google Customer Reviews</h2>
                {data.rating && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                    {Number(data.rating).toFixed(1)} &#9733; ({data.total})
                  </span>
                )}
              </div>
              <p className="text-xs text-neutral-500">
                {data.reviews.length > 0
                  ? 'Verified feedback from Midnight Surprise customers on Google'
                  : 'Verified on Google · Ordered from us? Share your surprise story on Google'}
              </p>
            </div>
          </div>

          <a
            href={REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D81B4A] hover:bg-[#b8153d] px-4 py-2 text-xs font-bold text-white transition-colors"
          >
            <span className="text-amber-300">&#9733;</span>
            <span>Write a Google Review</span>
          </a>
        </div>

        {data.reviews.length > 0 && (
          <div className="mt-4 pt-4 border-t border-neutral-100 grid grid-cols-1 md:grid-cols-3 gap-3">
            {data.reviews.slice(0, 6).map((rev, idx) => (
              <div key={idx} className="rounded-xl bg-[#FDF2F5]/60 p-3.5 border border-[#F5DCE3]/70 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-neutral-900 truncate">{rev.author}</span>
                    <span className="text-xs text-amber-500 shrink-0">{'&#9733;'.repeat(Math.round(rev.rating || 5)).replace(/&#9733;/g, '★')}</span>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed line-clamp-4">{rev.text}</p>
                </div>
                {rev.time && <p className="text-[11px] text-neutral-400 mt-2">{rev.time}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
