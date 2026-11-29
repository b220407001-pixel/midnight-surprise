import { useEffect, useState } from 'react';
import { Clock, MessageCircle, Sparkles, ArrowRight, Moon } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsapp';

function getDhakaCountdown() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dhaka',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const local = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
  const now = Date.UTC(local.year, local.month - 1, local.day, local.hour, local.minute, local.second);
  const slotDay = local.hour === 0 && local.minute === 0 ? local.day : local.day + 1;
  const nextMidnightSlot = Date.UTC(local.year, local.month - 1, slotDay, 0, 1, 0);
  return Math.max(0, Math.floor((nextMidnightSlot - now) / 1000));
}

function formatCountdown(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':');
}

export default function Hero() {
  const [countdown, setCountdown] = useState(getDhakaCountdown);

  useEffect(() => {
    const interval = window.setInterval(() => setCountdown(getDhakaCountdown()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="top">
      <div className="border-b border-brand/10 bg-surfaceSoft">
        <div className="mx-auto flex max-w-container flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-2.5 text-center text-xs sm:text-sm">
          <Moon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <span className="font-medium text-rich">Tonight&apos;s 12:01 AM Midnight Delivery slot closes in</span>
          <time className="font-bold tabular-nums tracking-wider text-brand" aria-label={`${formatCountdown(countdown)} remaining`}>
            {formatCountdown(countdown)}
          </time>
          <a href="#shop" className="font-bold text-brand underline-offset-2 hover:underline">Order now!</a>
        </div>
      </div>
      {/* ── 2-Column Split Hero ───────────────────────────────────────── */}
      <div className="bg-white border-b border-borderLight">
        <div className="mx-auto max-w-container px-4 py-8 lg:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 lg:gap-12">

            {/* LEFT — Text card */}
            <div className="flex flex-col justify-center order-2 md:order-1">
              {/* Badge */}
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                <Clock className="h-3.5 w-3.5" />
                12:01 AM Midnight Delivery • Dhaka
              </span>

              {/* Heading */}
              <h1 className="mt-5 text-3xl sm:text-4xl md:text-[2.5rem] font-bold leading-tight tracking-tight text-rich">
                Unique Gifts for{' '}
                <span className="text-brand">Every Occasion</span>
              </h1>

              {/* Sub-text */}
              <p className="mt-4 text-sm sm:text-[15px] text-muted leading-relaxed max-w-md">
                Luxury cakes, fresh flower bouquets, imported chocolates, balloons,
                and custom surprise hampers delivered at the stroke of midnight across Dhaka.
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#shop"
                  className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-brand px-6 text-sm font-bold uppercase tracking-wide text-white hover:bg-brand-hover transition-colors shadow-sm"
                >
                  <span>Shop All 89 Gifts</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppLink(
                    'Hello Midnight Surprise! I want to customize a midnight gift package in Dhaka.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-[4px] border-2 border-rich bg-white px-5 text-sm font-bold uppercase tracking-wide text-rich hover:bg-rich hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* RIGHT — Cover banner at natural aspect ratio, no bars, no cropping */}
            <div className="order-1 md:order-2 rounded-2xl overflow-hidden border border-rose-100 shadow-md">
              <img
                src="assets/brand/cover-banner.jpg"
                alt="Midnight Surprise — Bengali flowers and gift delivery banner"
                className="w-full h-auto block"
              />
            </div>

          </div>
        </div>
      </div>

      {/* ── 3-Column Trust Strip ─────────────────────────────────────── */}
      <div className="border-b border-borderLight bg-white">
        <div className="mx-auto max-w-container px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-borderLight">

            <div className="flex items-center gap-3 px-4 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white rounded-sm">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-rich">12:01 AM Midnight Slot</h2>
                <p className="text-xs text-muted">On-time surprise delivery across Dhaka</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white rounded-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-rich">Custom Gift Packages</h2>
                <p className="text-xs text-muted">Tailored to your budget &amp; occasion</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-white rounded-sm">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-rich">Direct WhatsApp Support</h2>
                <p className="text-xs text-muted">bKash, Nagad &amp; Cash on Delivery</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
