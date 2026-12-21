import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC } from '../data/clinic';

const FOOTER_WA_URL = buildWhatsAppUrl(
  'Hello Alder & Grove Dental, I would like to ask a question.'
);

export function Footer() {
  return (
    <footer className="bg-clinic-surface-low border-t border-clinic-outline-variant py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex flex-col gap-1">
          <span className="font-display font-semibold text-base text-clinic-ink">
            {CLINIC.name}
          </span>
          <span className="text-sm text-clinic-ink-muted">
            {CLINIC.addressFull}
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-clinic-ink-muted"
        >
          <a href="#doctors" className="hover:text-clinic-primary transition-colors">
            Doctors
          </a>
          <a href="#services" className="hover:text-clinic-primary transition-colors">
            Treatments
          </a>
          <a href="#map-section" className="hover:text-clinic-primary transition-colors">
            Google Map
          </a>
          <a
            href={FOOTER_WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-whatsapp font-semibold hover:underline underline-offset-4"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
