import { useState } from 'react';
import { Headphones, MessageCircle, Phone, X } from 'lucide-react';
import { WHATSAPP_DISPLAY, buildWhatsAppLink } from '../utils/whatsapp';

export default function FloatingSupportWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="w-64 overflow-hidden rounded-2xl border border-brand/20 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-brand px-4 py-3 text-white">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider">Midnight Surprise</p>
              <p className="text-[11px] text-white/85">Online now &middot; Quick reply</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close support menu"
              className="rounded-full p-1 text-white/85 hover:bg-white/20 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2 p-3">
            <a
              href={buildWhatsAppLink('Hello Midnight Surprise! I need help with an order.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-borderLight px-3 py-2.5 text-xs font-bold text-rich transition-colors hover:border-[#25D366] hover:bg-[#F2FDF5]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <p>Chat on WhatsApp</p>
                <p className="text-[10px] font-normal text-muted">Fastest order support</p>
              </div>
            </a>

            <a
              href="https://m.me/surprise.midnight"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-borderLight px-3 py-2.5 text-xs font-bold text-rich transition-colors hover:border-[#0084FF] hover:bg-[#F0F7FF]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0084FF] text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.912 1.447 5.512 3.713 7.213V22l3.385-1.858c.903.25 1.86.385 2.902.385 5.523 0 10-4.145 10-9.284C22 6.145 17.523 2 12 2zm1.003 12.495l-2.546-2.715-4.968 2.715 5.465-5.8 2.608 2.715 4.906-2.715-5.465 5.8z" />
                </svg>
              </span>
              <div>
                <p>Facebook Messenger</p>
                <p className="text-[10px] font-normal text-muted">m.me/surprise.midnight</p>
              </div>
            </a>

            <a
              href="tel:+8801814790752"
              className="flex items-center gap-3 rounded-xl border border-borderLight px-3 py-2.5 text-xs font-bold text-rich transition-colors hover:border-brand hover:bg-surfaceSoft"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p>Call Directly</p>
                <p className="text-[10px] font-normal text-muted">{WHATSAPP_DISPLAY}</p>
              </div>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open live support options"
        className="relative flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#FFF2F4] to-[#FFDCE2] text-brand shadow-xl transition-transform hover:scale-105"
      >
        <Headphones className="h-6 w-6" />
        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
          <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-white bg-[#22C55E]" />
        </span>
      </button>
    </div>
  );
}