import GoogleReviews from './GoogleReviews';
import { Clock, ShieldCheck, RefreshCw, MapPin, Phone, MessageCircle, PackagePlus, Sparkles, HelpCircle } from 'lucide-react';
import { FACEBOOK_URL, WHATSAPP_DISPLAY, buildWhatsAppLink } from '../utils/whatsapp';
import FloatingSupportWidget from './FloatingSupportWidget';

export default function BrandSections() {
  return (
    <>
      <section id="delivery-charges" className="border-t border-borderLight bg-white py-5 md:py-7">
        <div className="mx-auto max-w-container space-y-4 px-4">
          <div className="flex flex-col gap-4 rounded-md border border-borderLight bg-surfaceSoft p-5 sm:p-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-serif text-lg font-semibold text-rich">
                On-Demand &amp; Emergency Delivery Services
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                শুধু উপহার নয়—বাংলাদেশে থাকা প্রিয়জনের জন্য lunch, dinner, বাজার বা grocery এবং জরুরি health-aid essentials পাঠানোর অনুরোধও করতে পারেন। পণ্য, লোকেশন ও সময়ের availability WhatsApp-এ নিশ্চিত করুন।
              </p>
            </div>
            <a
              href={buildWhatsAppLink('Hi Midnight Surprise, I need an urgent or custom delivery in Bangladesh (Lunch/Dinner/Grocery/Essentials).')}
              onClick={() => window.fbq?.('track', 'Contact')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-rich px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand sm:text-xs"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order Custom / Urgent Delivery on WhatsApp</span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-md border border-borderLight bg-white p-5">
              <div className="flex items-center gap-2">
                <PackagePlus className="h-4 w-4 shrink-0 text-brand" />
                <h3 className="font-serif text-base font-semibold text-rich">
                  Personal / Handmade Gift Pickup
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                Have a handmade or personal gift unavailable in shops? We can pick it up and include
                it with your surprise delivery (minimum <strong className="font-semibold text-rich">1 package</strong> from us, location
                near <strong className="font-semibold text-rich">Moghbazar / Kataban</strong>, separate pickup charge <strong className="font-semibold text-rich">&#2547;300</strong>).
                Non-perishable courier outside Dhaka: <strong className="font-semibold text-rich">&#2547;150</strong>.
              </p>
            </div>

            <div className="rounded-md border border-borderLight bg-surfaceSoft p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-brand" />
                <h3 className="font-serif text-base font-semibold text-rich">
                  Personalized Add-Ons &amp; Extras
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                Photo Frame <strong className="font-semibold text-rich">&#2547;1,000</strong> • Engraved Diary <strong className="font-semibold text-rich">&#2547;1,100</strong> •
                Engraved Wallet <strong className="font-semibold text-rich">&#2547;1,100</strong> • Mobile Cover <strong className="font-semibold text-rich">&#2547;600</strong> •
                Magic Mug <strong className="font-semibold text-rich">&#2547;550</strong> • Ceramic Mug <strong className="font-semibold text-rich">&#2547;450</strong> •
                Keyring <strong className="font-semibold text-rich">&#2547;300</strong> • Sorry / Birthday Card <strong className="font-semibold text-rich">&#2547;300</strong> •
                Islamic Packages from <strong className="font-semibold text-rich">&#2547;5,000</strong>.
              </p>
            </div>

            <div className="rounded-md border border-borderLight bg-white p-5">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 shrink-0 text-brand" />
                <h3 className="font-serif text-base font-semibold text-rich">
                  Why is the Midnight Fee &#2547;400–&#2547;450?
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                At 12:01 AM public transport is unavailable, so we use dedicated Uber/bike rides and
                extra safety handling for cakes, flowers &amp; gifts. We don&apos;t bulk-stock—every
                order is sourced fresh from multiple branded shops and hand-delivered safely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dhaka 12:01 AM Delivery, Return & Refund Policy */}
      <section id="policies" className="border-t border-borderLight bg-surfaceSoft/70 py-6 md:py-8">
        <div className="mx-auto max-w-container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Customer Promise
            </span>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-rich md:text-3xl">
              Delivery, Return &amp; Refund Policy
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-md border border-borderLight bg-white p-5">
              <Clock className="h-5 w-5 text-brand" />
              <h3 className="mt-2.5 font-serif text-lg font-semibold text-rich">
                Scheduled Delivery Promise
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Prepayment confirms your order. Tell us your custom gift items or pick a package—we source everything fresh and deliver inside Dhaka during daytime (2:00 PM–9:00 PM, &#2547;250) or at 11:59 PM / 12:01 AM midnight (&#2547;400; min. order &#2547;1,500; custom multi-shop sourcing fee &#2547;400–&#2547;450). We also operate branches in Chattogram, Sylhet &amp; Mymensingh; special cake/flower requests to other districts are fulfilled by covering our team member&apos;s round-trip travel fare. Delivery charge is waived if delayed over 2 hours due to our fault.
              </p>
            </div>

            <div className="rounded-md border border-borderLight bg-white p-5">
              <ShieldCheck className="h-5 w-5 text-brand" />
              <h3 className="mt-2.5 font-serif text-lg font-semibold text-rich">
                Customized Orders
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Personalized cakes, custom flower arrangements, and tailored gift hampers cannot be
                cancelled or modified once preparation begins, even in the event of a delay.
              </p>
            </div>

            <div className="rounded-md border border-borderLight bg-white p-5">
              <RefreshCw className="h-5 w-5 text-brand" />
              <h3 className="mt-2.5 font-serif text-lg font-semibold text-rich">
                7-Day Return &amp; Refund
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Defective, damaged, or wrong non-custom items in original packaging are eligible for
                return within 7 days. Approved refunds are processed within 7–14 business days
                (delivery fee refunded if delayed &gt;6 hours due to our fault).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-t border-borderLight bg-white py-6 md:py-8">
        <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-7 px-4 md:grid-cols-2">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Get In Touch
            </span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-rich md:text-3xl">
              Visit or Message Midnight Surprise
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
              দেশ বা বিদেশ—যেখান থেকেই অর্ডার করুন, বাংলাদেশে থাকা প্রিয়জনের birthday, anniversary বা যেকোনো আয়োজনের উপহার পরিকল্পনায় WhatsApp-এ কথা বলুন। Corporate event এবং custom gifting-এর অর্ডারও নেওয়া হয়।
            </p>

            <div className="mt-6 space-y-4 text-sm text-rich/85">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <div>
                  <strong className="block font-semibold text-rich">Store Address</strong>
                  <span className="text-muted">Shop 02, Concord Tower, Kataban, Dhaka, Bangladesh</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <div>
                  <strong className="block font-semibold text-rich">Phone &amp; WhatsApp</strong>
                  <a
                    href={buildWhatsAppLink('Hello Midnight Surprise!')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand hover:underline"
                  >
                    {WHATSAPP_DISPLAY} (01814790752)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <div>
                  <strong className="block font-semibold text-rich">Order &amp; Support Hours</strong>
                  <span className="text-muted">11:00 AM – 11:59 PM daily (12:01 AM Midnight Delivery available)</span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink('Hello Midnight Surprise! I have a question about an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-rich px-5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-borderLight bg-white px-5 text-xs font-semibold uppercase tracking-wider text-rich transition-colors hover:border-rich"
              >
                <span>Facebook Page</span>
              </a>
            </div>
          </div>

          <div className="aspect-[4/3] overflow-hidden rounded-lg border border-borderLight bg-surfaceSoft">
            <img
              src="assets/brand/contact-feature.jpg"
              alt="Midnight Surprise Gift Delivery Arrangement"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      <GoogleReviews />
      <footer className="border-t border-white/10 bg-black py-4 text-white/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs">
          <span>&copy; 2026 Midnight Surprise. All rights reserved.</span>
          <div className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-wider text-white/85">
            <a href="#about" className="transition-colors hover:text-white">About Us</a>
            <a href="#policies" className="transition-colors hover:text-white">Delivery Policy</a>
            <a href="#contact" className="transition-colors hover:text-white">Contact</a>
          </div>
          <div className="inline-flex items-center gap-2 text-white/85">
            <img
              src="/assets/jnu-logo.png"
              alt="Jagannath University, Dhaka"
              className="h-7 w-auto shrink-0 object-contain"
            />
            <span>Proudly operated by students of Jagannath University, Dhaka</span>
          </div>
        </div>
      </footer>

      <FloatingSupportWidget />
    </>
  );
}
