import { FACEBOOK_URL } from '../utils/whatsapp';

export default function FounderSection({ productCount = 0 }) {
  return (
    <section id="about" className="border-b border-borderLight bg-white py-14 md:py-20">
      <div className="mx-auto max-w-container px-4">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="flex justify-center md:justify-end">
            <div className="relative w-full max-w-[340px] overflow-hidden rounded-2xl border border-borderLight shadow-xl">
              <img
                src="assets/brand/founder-delivery.webp"
                alt="Midnight Surprise gift delivery in Dhaka"
                className="h-auto w-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-brand/90 px-3 py-2 text-center backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-white">Delivery · 2:00 PM–12:00 Midnight</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center text-center md:text-left">
            <span className="mx-auto mb-4 inline-block w-fit rounded-full border border-brand/20 bg-[#FFF5F6] px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand md:mx-0">
              About Midnight Surprise
            </span>
            <h2 className="text-2xl font-bold leading-tight tracking-tight text-rich sm:text-3xl md:text-[2rem]">
              আপনার হয়ে ভালোবাসার উপহার পৌঁছে দিই
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-muted sm:text-[15px] md:mx-0">
              আপনি কাজের চাপে থাকুন, কিংবা দেশ-বিদেশে—বাংলাদেশে থাকা প্রিয়জনের বিশেষ দিনটি উদযাপনে আমরা পাশে আছি। Birthday, anniversary, sorry বলার মুহূর্ত, Father’s Day, Mother’s Day, congratulations বা corporate event—প্রতিটি উপলক্ষের জন্য আছে গিফট, ফুল, কেক, চকলেট ও কাস্টমাইজড সারপ্রাইজ প্যাকেজ।
            </p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-[15px] md:mx-0">
              প্রতিদিন দুপুর ২টা থেকে রাত ১২টা পর্যন্ত ডেলিভারি করি। ঢাকায় 12:01 AM midnight delivery-ও বুক করা যায়। বাংলাদেশের বিভিন্ন জায়গায় পাঠানোর আগে ঠিকানা, ডেলিভারির সময় ও চার্জ আমাদের সঙ্গে নিশ্চিত করে নিন।
            </p>

            <div className="mt-7 rounded-xl border border-brand/15 bg-surfaceSoft p-5 text-left">
              <p className="text-xs font-bold uppercase tracking-widest text-brand">A recent six-month anniversary surprise</p>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]">
                যুক্তরাষ্ট্র থেকে এক ভাইয়া আগের দিন রাত ৮টার দিকে যোগাযোগ করে পরদিন রাত ১২টায় Mirpur-এ সারপ্রাইজ ডেলিভারি দিতে বলেছিলেন—তাঁদের ছিল ছয় মাসের anniversary। অল্প সময়ে যত্ন নিয়ে প্যাকেজটি তৈরি করে পৌঁছে দিয়েছি। লাস্ট-মিনিটে উপলক্ষ মনে পড়লেও, সময় ও পণ্যের availability মিললে আমাদের সঙ্গে কথা বলুন।
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                আমাদের Facebook পেজের delivered package-গুলোর ছবি থেকে পছন্দের প্যাকেজের screenshot পাঠান—দাম ও বিস্তারিত জানাব, আর চাইলে সেটি আপনার পছন্দমতো customize করব।
              </p>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex text-xs font-bold text-brand underline underline-offset-2 hover:text-rich">
                Browse delivered surprises on Facebook
              </a>
            </div>

            <div className="mx-auto mt-7 grid max-w-sm grid-cols-2 gap-4 md:mx-0">
              <div className="rounded-lg border border-borderLight bg-[#FFF5F6] px-3 py-4 text-center">
                <p className="text-xl font-bold text-brand">Hundreds</p>
                <p className="mt-0.5 text-xs text-muted">of packages delivered</p>
              </div>
              <div className="rounded-lg border border-borderLight bg-[#FFF5F6] px-3 py-4 text-center">
                <p className="text-xl font-bold text-brand">{productCount}+</p>
                <p className="mt-0.5 text-xs text-muted">gift options to explore</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
