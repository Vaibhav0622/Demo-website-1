import { Clock, MessageCircle, ShieldCheck, Zap } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC } from '../data/clinic';
import { ClinicImage } from './ClinicImage';

const URGENT_WA_URL = buildWhatsAppUrl(
  'Hi, I need an urgent dental appointment today.'
);

export function Hero() {
  return (
    <section className="border-b border-clinic-outline-variant bg-clinic-surface-low">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-on-whatsapp-container tabular-nums">
              <ShieldCheck className="w-4 h-4 text-whatsapp shrink-0" aria-hidden="true" />
              <span>Accepting new patients</span>
              <span aria-hidden="true" className="text-clinic-outline">·</span>
              <span>Same-week WhatsApp booking</span>
            </p>

            <h1 className="font-display font-bold text-[34px] leading-[1.12] tracking-[-0.02em] md:text-[52px] md:leading-[1.1] md:tracking-[-0.025em] text-clinic-ink text-balance">
              Calm, honest dental care for the whole family.
            </h1>

            <p className="text-[15px] md:text-[17px] leading-[1.55] text-clinic-ink-muted max-w-[60ch]">
              Meet our three neighborhood specialists under one roof—general dentistry, dental implants, and clear aligners—with transparent pricing and instant WhatsApp scheduling.
            </p>

            <div className="lg:hidden rounded-md overflow-hidden border border-clinic-outline-variant bg-clinic-surface-lowest">
              <ClinicImage
                src={CLINIC.heroImageUrl}
                alt={CLINIC.heroImageAlt}
                className="w-full h-52 sm:h-64 object-cover"
                fallbackLabel="Sunlit reception lounge"
                priority
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#whatsapp-inquiry"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-whatsapp text-on-whatsapp text-sm font-semibold hover:bg-clinic-primary transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Start WhatsApp Inquiry</span>
              </a>

              <a
                href="#doctors"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-clinic-surface-lowest text-clinic-primary border border-clinic-outline-variant text-sm font-semibold hover:bg-clinic-surface-container transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Meet Our 3 Doctors</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 border-t border-clinic-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-clinic-ink-muted">Clinic Hours</span>
              <span className="font-mono text-[13px] font-medium text-clinic-ink tabular-nums">
                {CLINIC.hoursShort}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-clinic-ink-muted">WhatsApp Desk</span>
              <span className="font-mono text-[13px] font-medium text-clinic-ink tabular-nums">
                {CLINIC.phoneDisplay}
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1 flex flex-col gap-1">
              <span className="text-xs font-medium text-clinic-ink-muted">Location</span>
              <span className="font-mono text-[13px] font-medium text-clinic-ink">
                <span className="sm:hidden">{CLINIC.addressCompact}</span>
                <span className="hidden sm:inline">{CLINIC.addressShort}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex lg:col-span-6 flex-col gap-4 justify-between">
          <div className="flex-1 min-h-[380px] rounded-md overflow-hidden border border-clinic-outline-variant bg-clinic-surface-lowest">
            <ClinicImage
              src={CLINIC.heroImageUrl}
              alt={CLINIC.heroImageAlt}
              className="w-full h-full object-cover"
              fallbackLabel="Sunlit reception lounge"
              priority
            />
          </div>

          <div className="bg-clinic-surface-lowest border border-clinic-outline-variant rounded-md p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-full bg-whatsapp-container text-on-whatsapp-container flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] font-semibold text-clinic-ink">
                  Need a same-day toothache slot?
                </span>
                <span className="text-sm text-clinic-ink-muted">
                  Message our front desk directly on WhatsApp—typical reply in 5 minutes.
                </span>
              </div>
            </div>
            <a
              href={URGENT_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-whatsapp text-on-whatsapp text-sm font-semibold hover:bg-clinic-primary transition-colors whitespace-nowrap"
            >
              <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Urgent Chat</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
