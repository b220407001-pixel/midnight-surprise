import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsapp';

export default function FloatingSupportWidget() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-2.5">
      <a
        href="tel:+8801814790752"
        aria-label="Call Midnight Surprise"
        title="Call +880 1814-790752"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-borderLight bg-white text-rich shadow-md transition-colors hover:border-rich hover:bg-rich hover:text-white"
      >
        <Phone className="h-4 w-4" />
      </a>

      <a
        href="https://m.me/surprise.midnight"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on Facebook Messenger"
        title="Facebook Messenger"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-borderLight bg-white text-rich shadow-md transition-colors hover:border-rich hover:bg-rich hover:text-white"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.912 1.447 5.512 3.713 7.213V22l3.385-1.858c.903.25 1.86.385 2.902.385 5.523 0 10-4.145 10-9.284C22 6.145 17.523 2 12 2zm1.003 12.495l-2.546-2.715-4.968 2.715 5.465-5.8 2.608 2.715 4.906-2.715-5.465 5.8z" />
        </svg>
      </a>

      <a
        href={buildWhatsAppLink('Hello Midnight Surprise! I need help with an order.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="relative flex h-11 w-11 items-center justify-center rounded-full border border-brand/20 bg-brand text-white shadow-lg transition-colors hover:bg-brand-hover"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
