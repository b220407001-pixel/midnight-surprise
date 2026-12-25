import { FACEBOOK_URL } from '../utils/whatsapp';

export default function FounderSection({ productCount = 0 }) {
  return (
    <section id="about" className="border-b border-borderLight bg-white py-10 md:py-14">
      <div className="mx-auto max-w-5xl px-4">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
          <div className="flex justify-center">
            <div className="relative w-full max-w-[380px] overflow-hidden rounded-lg border border-borderLight bg-surfaceSoft shadow-sm">
              <img
                src="assets/brand/founder-delivery.webp"
                alt="Midnight Surprise gift delivery in Dhaka"
                className="h-auto w-full object-cover"
                loading="lazy"
              />
              <div className="border-t border-borderLight bg-white/95 px-4 py-2.5 text-center backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rich">
                  Daily Delivery · 2:00 PM – 10:00 PM
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center text-center md:text-left">
            <div className="mx-auto mb-3 flex items-center gap-2.5 md:mx-0">
              <span className="h-px w-5 bg-brand" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                About Midnight Surprise
              </span>
            </div>
            <h2 className="font-serif text-2xl font-semibold leading-snug tracking-tight text-rich sm:text-3xl md:text-[2rem]">
              আপনার হয়ে ভালোবাসার উপহার পৌঁছে দিই
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px] md:mx-0">
              আপনি কাজের চাপে থাকুন, কিংবা দেশ-বিদেশে—বাংলাদেশে থাকা প্রিয়জনের বিশেষ দিনটি উদযাপনে আমরা পাশে আছি। Birthday, anniversary, sorry বলার মুহূর্ত, Father’s Day, Mother’s Day, congratulations বা corporate event—প্রতিটি উপলক্ষের জন্য আছে গিফট, ফুল, কেক, চকলেট ও কাস্টমাইজড সারপ্রাইজ প্যাকেজ।
            </p>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px] md:mx-0">
              প্রতিদিন দুপুর ২টা থেকে রাত ১০টা পর্যন্ত ডেলিভারি করি। ঢাকায় 12:01 AM midnight delivery-ও বুক করা যায়। বাংলাদেশের বিভিন্ন জায়গায় পাঠানোর আগে ঠিকানা, ডেলিভারির সময় ও চার্জ আমাদের সঙ্গে নিশ্চিত করে নিন।
            </p>

            <div className="mt-5 rounded-md border border-borderLight bg-surfaceSoft p-4 text-left sm:p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                Last-Minute &amp; Custom Orders
              </p>
              <p className="mt-2 text-sm leading-relaxed text-rich/85">
                Planning on short notice? A client in the US recently reached out at 8:00 PM for a midnight anniversary delivery in Mirpur—and we had it curated and delivered right on time. Subject to availability, we gladly accommodate urgent requests.
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-rich">
                শেষ মুহূর্তে মনে পড়লেও চিন্তা নেই—সময় ও স্টক থাকলে আমরা সাধ্যমতো ব্যবস্থা করে দিই।
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Spotted a past arrangement you love? Send us a screenshot from our Facebook page for pricing and custom options.
              </p>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-xs font-semibold text-brand underline underline-offset-4 hover:text-rich"
              >
                Browse delivered surprises on Facebook
              </a>
            </div>

            <div className="mx-auto mt-5 grid max-w-sm grid-cols-2 gap-3 md:mx-0">
              <div className="rounded-md border border-borderLight bg-white px-4 py-3 text-center">
                <p className="font-serif text-xl font-semibold text-rich">Hundreds</p>
                <p className="mt-0.5 text-xs text-muted">of packages delivered</p>
              </div>
              <div className="rounded-md border border-borderLight bg-white px-4 py-3 text-center">
                <p className="font-serif text-xl font-semibold text-rich">{productCount}+</p>
                <p className="mt-0.5 text-xs text-muted">gift options to explore</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
