import { MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC } from '../data/clinic';

const DIRECT_WA_URL = buildWhatsAppUrl(
  'Hello Alder & Grove Dental, I would like to book a visit.'
);

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-clinic-surface/95 backdrop-blur-sm border-b border-clinic-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4 md:gap-8">
        <a
          href="#top"
          className="font-display font-bold text-base md:text-lg tracking-tight text-clinic-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clinic-primary rounded-sm"
        >
          <span className="md:hidden">{CLINIC.shortName}</span>
          <span className="hidden md:inline">{CLINIC.name}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-clinic-ink-muted"
        >
          <a
            href="#doctors"
            className="hover:text-clinic-primary hover:underline underline-offset-4 decoration-clinic-primary/50 transition-colors whitespace-nowrap shrink-0"
          >
            Doctors
          </a>
          <a
            href="#services"
            className="hover:text-clinic-primary hover:underline underline-offset-4 decoration-clinic-primary/50 transition-colors whitespace-nowrap shrink-0"
          >
            Treatments
          </a>
          <a
            href="#map-section"
            className="hover:text-clinic-primary hover:underline underline-offset-4 decoration-clinic-primary/50 transition-colors whitespace-nowrap shrink-0"
          >
            Location &amp; Map
          </a>
          <a
            href="#whatsapp-inquiry"
            className="hover:text-clinic-primary hover:underline underline-offset-4 decoration-clinic-primary/50 transition-colors whitespace-nowrap shrink-0"
          >
            WhatsApp Inquiry
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#map-section"
            aria-label="Jump to clinic location map"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-clinic-surface-lowest border border-clinic-outline-variant text-clinic-secondary hover:bg-clinic-surface-low transition-colors shrink-0"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={DIRECT_WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-3.5 md:px-5 py-2 md:py-2.5 rounded-full bg-whatsapp text-on-whatsapp text-xs md:text-sm font-semibold hover:bg-clinic-primary transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="md:hidden">WhatsApp</span>
            <span className="hidden md:inline">Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
