import { Phone } from 'lucide-react';
import { salonInfo } from '../data/salon';

export const whatsappLink = (text: string) =>
  `https://wa.me/${salonInfo.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.1-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.300-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.300-.2.300-.9.900-.9 2.200s1 2.500 1.100 2.700c.1.200 1.900 2.900 4.600 4 1.700.7 2.400.8 3.200.7.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.6-.3Z" />
    </svg>
  );
}

/** Call and WhatsApp buttons. The number itself is never shown. */
export function ContactLinks({ button }: { button: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={`tel:${salonInfo.phone.replace(/\s/g, '')}`} className={`btn gap-3 ${button}`}>
        <Phone className="h-6 w-6" aria-hidden />
        Call
      </a>
      <a href={whatsappLink('Hello Bollywood Salon, I have a question.')} target="_blank" rel="noopener noreferrer" className={`btn gap-3 ${button}`}>
        <WhatsAppIcon className="h-7 w-7" />
        WhatsApp
      </a>
    </div>
  );
}
