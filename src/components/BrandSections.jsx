import { Clock, ShieldCheck, RefreshCw, MapPin, Phone, MessageCircle, Truck, Moon } from 'lucide-react';
import { FACEBOOK_URL, WHATSAPP_DISPLAY, buildWhatsAppLink } from '../utils/whatsapp';

export default function BrandSections() {
  return (
    <>
      <section id="delivery-charges" className="border-t border-borderLight bg-white py-12 md:py-16">
        <div className="mx-auto max-w-container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">Dhaka &amp; Bangladesh-wide</span>
            <h2 className="mt-1.5 text-2xl font-bold text-[#1e1e1e] md:text-3xl">Delivery Times, Charges &amp; Express Services</h2>
            <p className="mt-2 text-sm text-muted">ঢাকায় প্রতিদিন দুপুর ২টা–রাত ১২টা ডেলিভারি। দেশের অন্য জায়গায় পাঠানোর ঠিকানা ও চার্জ অর্ডারের আগে নিশ্চিত করুন।</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <article className="border border-borderLight bg-surfaceSoft p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-brand text-white"><Moon className="h-5 w-5" /></span>
                <div>
                  <h3 className="text-sm font-bold text-rich sm:text-base">12:01 AM Midnight Surprise</h3>
                  <p className="text-xs text-muted">Dhaka · scheduled slot on request</p>
                </div>
                <strong className="ml-auto whitespace-nowrap text-lg font-bold text-brand">৳400</strong>
              </div>
            </article>

            <article className="border border-borderLight bg-surfaceSoft p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-brand text-white"><Truck className="h-5 w-5" /></span>
                <div>
                  <h3 className="text-sm font-bold text-rich sm:text-base">Afternoon, Evening &amp; Night</h3>
                  <p className="text-xs text-muted">2:00 PM – 12:00 midnight · Dhaka</p>
                </div>
                <strong className="ml-auto whitespace-nowrap text-lg font-bold text-brand">৳250</strong>
              </div>
            </article>
          </div>

          <div className="mt-4 flex flex-col gap-5 border border-brand/20 bg-surfaceSoft p-5 sm:p-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-base font-bold text-rich">On-Demand &amp; Emergency Delivery Services</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#333333]">
                শুধু উপহার নয়—বাংলাদেশে থাকা প্রিয়জনের জন্য lunch, dinner, বাজার বা grocery এবং জরুরি health-aid essentials পাঠানোর অনুরোধও করতে পারেন। পণ্য, লোকেশন ও সময়ের availability WhatsApp-এ নিশ্চিত করুন।
              </p>
            </div>
            <a
              href={buildWhatsAppLink('Hi Midnight Surprise, I need a custom/urgent delivery for someone in Bangladesh (Lunch/Dinner/Grocery/Emergency health-aid essentials). Delivery location: [district/area].')}
              onClick={() => window.fbq?.('track', 'Contact')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#25D366] px-5 py-3 text-center text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order Custom / Urgent Delivery on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Dhaka 12:01 AM Delivery, Return & Refund Policy */}
      <section id="policies" className="border-t border-borderLight bg-surfaceSoft py-12 md:py-16">
        <div className="mx-auto max-w-container px-4">
          <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Customer Promise
            </span>
            <h2 className="mt-1.5 text-2xl md:text-3xl font-bold text-[#1e1e1e]">
              Delivery, Return &amp; Refund Policy
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="border border-borderLight bg-white p-6">
              <Clock className="h-7 w-7 text-brand" />
              <h3 className="mt-3 text-base font-bold text-[#1e1e1e]">
                Scheduled Delivery Promise
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]">
                Deliveries run from 2:00 PM to 12:00 midnight; a 12:01 AM Dhaka slot can also be requested. If a scheduled delivery is missed or delayed beyond 2 hours due to our fault, the delivery charge is waived. Confirm location, time and availability before ordering.
              </p>
            </div>

            <div className="border border-borderLight bg-white p-6">
              <ShieldCheck className="h-7 w-7 text-brand" />
              <h3 className="mt-3 text-base font-bold text-[#1e1e1e]">
                Customized Orders
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]">
                Personalized cakes, custom flower arrangements, and tailored gift hampers cannot be
                cancelled or modified once preparation begins, even in the event of a delay.
              </p>
            </div>

            <div className="border border-borderLight bg-white p-6">
              <RefreshCw className="h-7 w-7 text-brand" />
              <h3 className="mt-3 text-base font-bold text-[#1e1e1e]">
                7-Day Return &amp; Refund
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]">
                Defective, damaged, or wrong non-custom items in original packaging are eligible for
                return within 7 days. Approved refunds are processed within 7–14 business days
                (delivery fee refunded if delayed &gt;6 hours due to our fault).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-t border-borderLight bg-white py-12 md:py-16">
        <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-8 px-4 md:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Get In Touch
            </span>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold text-[#1e1e1e]">
              Visit or Message Midnight Surprise
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#333333]">
              দেশ বা বিদেশ—যেখান থেকেই অর্ডার করুন, বাংলাদেশে থাকা প্রিয়জনের birthday, anniversary বা যেকোনো আয়োজনের উপহার পরিকল্পনায় WhatsApp-এ কথা বলুন। Corporate event এবং custom gifting-এর অর্ডারও নেওয়া হয়।
            </p>

            <div className="mt-6 space-y-4 text-sm text-[#333333]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <div>
                  <strong className="block text-black">Store Address</strong>
                  <span>Shop 02, Concord Tower, Kataban, Dhaka, Bangladesh</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <div>
                  <strong className="block text-black">Phone &amp; WhatsApp</strong>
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
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink('Hello Midnight Surprise! I have a question about an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-[4px] bg-[#25D366] px-5 text-xs font-bold uppercase tracking-wide text-white hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-[4px] bg-brand px-5 text-xs font-bold uppercase tracking-wide text-white hover:bg-rich transition-colors"
              >
                <span>Facebook Page</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden border border-borderLight bg-surfaceSoft">
            <img
              src="assets/brand/contact-feature.jpg"
              alt="Midnight Surprise Gift Delivery Arrangement"
              loading="lazy"
              className="h-full max-h-[400px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Pre-Footer Crimson Band */}
      <div className="bg-brand py-6 text-white">
        <div className="mx-auto flex max-w-container flex-col sm:flex-row items-center justify-between gap-4 px-4 text-center sm:text-left">
          <div>
            <p className="text-base font-bold">ব্যক্তিগত উপলক্ষ হোক বা corporate event—গিফটিংয়ের দায়িত্ব আমাদের দিন</p>
            <p className="text-xs text-white/80">
              দুপুর ২টা–রাত ১২টা ডেলিভারি · দেশ-বিদেশ থেকে অর্ডার · পছন্দমতো কাস্টমাইজেশন
            </p>
          </div>
          <a
            href={buildWhatsAppLink('Hello Midnight Surprise! I would like to discuss a custom gift delivery in Bangladesh. Occasion: [occasion]. Delivery location: [district/area].')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[4px] bg-white px-5 text-xs font-bold uppercase tracking-wide text-brand hover:bg-rich hover:text-white transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Black Footer (matching giftrosesbd.com structure) */}
      <footer className="bg-black text-white py-10">
        <div className="mx-auto max-w-container px-4">
          {/* 3-Column Bordered Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-[4px] border border-white/20 p-5 text-center">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Delivery, 2 PM–12 Midnight
              </h3>
              <p className="mt-1.5 text-xs text-white/80">
                Afternoon to late-night delivery in Dhaka; 12:01 AM slots by request. Nationwide delivery—confirm location and charges.
              </p>
            </div>
            <div className="rounded-[4px] border border-white/20 p-5 text-center">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Flexible Payments
              </h3>
              <p className="mt-1.5 text-xs text-white/80">
                Order for loved ones in Bangladesh, even from abroad. Ask us about payment and delivery options.
              </p>
            </div>
            <div className="rounded-[4px] border border-white/20 p-5 text-center">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Kataban Storefront
              </h3>
              <p className="mt-1.5 text-xs text-white/80">
                Shop 02, Concord Tower, Kataban, Dhaka • {WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-xs font-bold uppercase tracking-wider text-white/80">
            <a href="#about" className="hover:text-white transition-colors">About Us</a>
            <a href="#policies" className="hover:text-white transition-colors">Delivery Policy</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Centered Social Links */}
          <div className="mt-7 flex items-center justify-center gap-3">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 items-center justify-center rounded-[4px] bg-[#1877F2] px-4 text-xs font-bold uppercase tracking-wide text-white hover:opacity-90"
            >
              Facebook
            </a>
            <a
              href={buildWhatsAppLink('Hello Midnight Surprise!')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 items-center justify-center rounded-[4px] bg-[#25D366] px-4 text-xs font-bold uppercase tracking-wide text-white hover:opacity-90"
            >
              WhatsApp
            </a>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs text-white/70">
            <span>&copy; {new Date().getFullYear()} Midnight Surprise. All rights reserved.</span>
            <span>Proudly operated by students of Jagannath University</span>
          </div>
        </div>
      </footer>

      {/* Floating Bottom-Right WhatsApp Button */}
      <a
        href={buildWhatsAppLink('Hello Midnight Surprise! I would like to order a gift.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </>
  );
}
