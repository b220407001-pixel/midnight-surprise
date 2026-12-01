import GoogleReviews from './GoogleReviews';
import { Clock, ShieldCheck, RefreshCw, MapPin, Phone, MessageCircle, Truck, Moon } from 'lucide-react';
import { FACEBOOK_URL, WHATSAPP_DISPLAY, buildWhatsAppLink } from '../utils/whatsapp';
import FloatingSupportWidget from './FloatingSupportWidget';

export default function BrandSections() {
  return (
    <>
      <section id="delivery-charges" className="border-t border-borderLight bg-white py-5 md:py-7">
        <div className="mx-auto max-w-container px-4">
          <div className="flex flex-col gap-5 border border-brand/20 bg-surfaceSoft p-5 sm:p-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-base font-bold text-rich">On-Demand &amp; Emergency Delivery Services</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#333333]">
                শুধু উপহার নয়—বাংলাদেশে থাকা প্রিয়জনের জন্য lunch, dinner, বাজার বা grocery এবং জরুরি health-aid essentials পাঠানোর অনুরোধও করতে পারেন। পণ্য, লোকেশন ও সময়ের availability WhatsApp-এ নিশ্চিত করুন।
              </p>
            </div>
            <a
              href={buildWhatsAppLink('Hi Midnight Surprise, I need an urgent or custom delivery in Bangladesh (Lunch/Dinner/Grocery/Essentials).')}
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
      <section id="policies" className="border-t border-borderLight bg-surfaceSoft py-6 md:py-8">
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
                Prepayment confirms your order. Tell us your custom gift items or pick a package—we source everything fresh and deliver inside Dhaka during daytime (2:00 PM–9:00 PM, &#2547;250) or at 11:59 PM / 12:01 AM midnight (&#2547;400; min. order &#2547;1,500; custom multi-shop sourcing fee &#2547;400–&#2547;450). We also operate branches in Chattogram, Sylhet &amp; Mymensingh; special cake/flower requests to other districts are fulfilled by covering our team member&apos;s round-trip travel fare. Delivery charge is waived if delayed over 2 hours due to our fault.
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
      <section id="contact" className="border-t border-borderLight bg-white py-6 md:py-8">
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

      {/* Black Footer (matching giftrosesbd.com structure) */}
            <section className="max-w-5xl mx-auto px-4 py-6">
        <div className="rounded-2xl bg-white p-5 shadow-sm border border-[#F5DCE3]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="text-base md:text-lg font-bold text-neutral-900">Birthday Gift Price Guide (BD)</h2>
            <span className="text-xs font-semibold text-[#D81B4A]">Min. Order &#2547;1,500 (Dhaka)</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 text-xs">
            <div className="rounded-xl bg-[#FDF2F5] px-3 py-2">
              <div className="font-semibold text-neutral-900">Custom Cakes (500g/1Kg)</div>
              <div className="text-[#D81B4A] font-bold mt-0.5">&#2547;1,500 &ndash; &#2547;6,500+</div>
            </div>
            <div className="rounded-xl bg-[#FDF2F5] px-3 py-2">
              <div className="font-semibold text-neutral-900">Flower Box / Bouquet</div>
              <div className="text-[#D81B4A] font-bold mt-0.5">&#2547;1,200 &ndash; &#2547;8,500+</div>
            </div>
            <div className="rounded-xl bg-[#FDF2F5] px-3 py-2">
              <div className="font-semibold text-neutral-900">Chocolate &amp; Hampers</div>
              <div className="text-[#D81B4A] font-bold mt-0.5">&#2547;2,000 &ndash; &#2547;12,000+</div>
            </div>
            <div className="rounded-xl bg-[#FDF2F5] px-3 py-2">
              <div className="font-semibold text-neutral-900">Balloon Bouquet</div>
              <div className="text-[#D81B4A] font-bold mt-0.5">&#2547;2,200 &ndash; &#2547;7,000+</div>
            </div>
            <div className="rounded-xl bg-[#FDF2F5] px-3 py-2">
              <div className="font-semibold text-neutral-900">Teddy &amp; Photo Frame</div>
              <div className="text-[#D81B4A] font-bold mt-0.5">&#2547;900 &ndash; &#2547;6,000+</div>
            </div>
            <div className="rounded-xl bg-[#FDF2F5] px-3 py-2">
              <div className="font-semibold text-neutral-900">Watch &amp; Perfume</div>
              <div className="text-[#D81B4A] font-bold mt-0.5">&#2547;1,600 &ndash; &#2547;13,000</div>
            </div>
            <div className="rounded-xl bg-[#FDF2F5] px-3 py-2">
              <div className="font-semibold text-neutral-900">Wallet, Shirt &amp; Nivea Pack</div>
              <div className="text-[#D81B4A] font-bold mt-0.5">&#2547;1,200 &ndash; &#2547;6,000</div>
            </div>
            <div className="rounded-xl bg-[#FDF2F5] px-3 py-2">
              <div className="font-semibold text-neutral-900">Digital Gift Cards</div>
              <div className="text-[#D81B4A] font-bold mt-0.5">&#2547;1,570 &ndash; &#2547;10,990</div>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-neutral-100 flex flex-wrap gap-2 text-xs font-semibold">
            <a href="/birthday-gifts-dhaka/" className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 hover:bg-[#D81B4A] hover:text-white transition-colors">Birthday Gifts Dhaka</a>
            <a href="/midnight-delivery-dhaka/" className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 hover:bg-[#D81B4A] hover:text-white transition-colors">12 AM Midnight Delivery</a>
            <a href="/send-gifts-from-abroad/" className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 hover:bg-[#D81B4A] hover:text-white transition-colors">Send Gifts from Abroad</a>
          </div>
        </div>
      </section>
            <GoogleReviews />
      <footer className="bg-black text-white py-6">
        <div className="mx-auto max-w-container px-4">
          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold uppercase tracking-wider text-white/80">
            <a href="#about" className="hover:text-white transition-colors">About Us</a>
            <a href="#policies" className="hover:text-white transition-colors">Delivery Policy</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs text-white/70">
            <span>&copy; {new Date().getFullYear()} Midnight Surprise. All rights reserved.</span>
            <span>Proudly operated by students of Jagannath University</span>
          </div>
        </div>
            <div className="mt-4 pt-4 border-t border-white/10 text-center">
        <a
          href="https://g.page/r/CQhbo92B1CizEAI/review"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#D81B4A] px-4 py-1.5 text-xs font-semibold text-white transition-colors"
        >
          <span className="text-amber-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          <span>Review us on Google</span>
        </a>
      </div>
    </footer>

      <FloatingSupportWidget />
    </>
  );
}
