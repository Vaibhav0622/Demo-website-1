import { MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC } from '../data/clinic';

const MOBILE_WA_URL = buildWhatsAppUrl(
  'Hello Alder & Grove Dental, I would like to book a visit.'
);

export function MobileStickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-clinic-surface/95 backdrop-blur-sm border-t border-clinic-outline-variant px-4 py-2 grid grid-cols-2 gap-3">
      <a
        href={CLINIC.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 h-10 rounded-md bg-clinic-surface-lowest border border-clinic-outline-variant text-sm font-semibold text-clinic-ink whitespace-nowrap"
      >
        <MapPin className="w-4 h-4 text-clinic-secondary shrink-0" aria-hidden="true" />
        <span>Google Map</span>
      </a>
      <a
        href={MOBILE_WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 h-10 rounded-full bg-whatsapp text-on-whatsapp text-sm font-semibold whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
