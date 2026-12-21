import { ArrowRight, Calendar, Languages, MessageCircle } from 'lucide-react';
import { DoctorName, DOCTORS, TreatmentName } from '../data/clinic';
import { ClinicImage } from './ClinicImage';

interface DoctorsSectionProps {
  onSelectDoctor: (doctor: DoctorName, treatment: TreatmentName) => void;
}

export function DoctorsSection({ onSelectDoctor }: DoctorsSectionProps) {
  return (
    <section id="doctors" className="py-12 md:py-16 border-b border-clinic-outline-variant bg-clinic-surface scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-semibold text-clinic-secondary">
              Our Clinical Team
            </span>
            <h2 className="font-display font-semibold text-[26px] leading-[1.2] md:text-[36px] md:leading-[1.18] tracking-[-0.02em] text-clinic-ink text-balance">
              Meet the doctors who will care for you
            </h2>
            <p className="text-[15px] md:text-[17px] leading-[1.5] text-clinic-ink-muted">
              Every appointment is led by one of our three senior clinicians. Choose a doctor below to pre-fill your WhatsApp inquiry.
            </p>
          </div>

          <a
            href="#whatsapp-inquiry"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-clinic-surface-lowest border border-clinic-outline-variant text-sm font-semibold text-clinic-primary hover:bg-clinic-surface-low transition-colors whitespace-nowrap shrink-0"
          >
            <span>Ask who fits your visit</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.id}
              className="bg-clinic-surface-lowest border border-clinic-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full"
            >
              {/* Mobile horizontal card header */}
              <div className="md:hidden flex gap-4 p-4 items-center border-b border-clinic-outline-variant">
                <div className="w-20 h-24 rounded-sm overflow-hidden border border-clinic-outline-variant bg-clinic-surface-low shrink-0">
                  <ClinicImage
                    src={doctor.imageUrl}
                    alt={doctor.imageAlt}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={doctor.name}
                  />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="text-xs font-medium text-clinic-secondary">
                    {doctor.specialtyMobile}
                  </span>
                  <h3 className="font-display font-semibold text-[20px] leading-[1.25] text-clinic-ink">
                    {doctor.name}
                  </h3>
                  <span className="font-mono text-[13px] font-medium text-clinic-ink-muted tabular-nums">
                    {doctor.credentialsMobile}
                  </span>
                </div>
              </div>

              {/* Desktop full portrait header */}
              <div className="hidden md:flex flex-col flex-1">
                <div className="h-72 lg:h-80 bg-clinic-surface-low border-b border-clinic-outline-variant overflow-hidden">
                  <ClinicImage
                    src={doctor.imageUrl}
                    alt={doctor.imageAlt}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={doctor.name}
                  />
                </div>
                <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-clinic-secondary">
                        {doctor.specialty}
                      </span>
                      <h3 className="font-display font-semibold text-[24px] leading-[1.22] tracking-[-0.015em] text-clinic-ink">
                        {doctor.name}
                      </h3>
                      <p className="font-mono text-[13px] font-medium text-clinic-ink-muted tabular-nums">
                        {doctor.credentials}
                      </p>
                    </div>

                    <p className="text-[15px] leading-[1.5] text-clinic-ink-muted">
                      {doctor.bio}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-clinic-outline-variant flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-sm text-clinic-ink">
                      <Calendar className="w-4 h-4 text-clinic-primary shrink-0" aria-hidden="true" />
                      <span className="font-mono text-[13px] font-medium tabular-nums">
                        {doctor.schedule}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-clinic-ink-muted">
                      <Languages className="w-4 h-4 text-clinic-primary shrink-0" aria-hidden="true" />
                      <span className="text-xs font-medium">{doctor.languages}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile card body */}
              <div className="md:hidden p-4 flex flex-col gap-3">
                <p className="text-[15px] leading-[1.45] text-clinic-ink-muted">
                  {doctor.bioMobile}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-clinic-ink-muted">
                  <span className="font-mono text-[13px] font-medium tabular-nums">
                    {doctor.scheduleMobile}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium">{doctor.languagesMobile}</span>
                </div>
              </div>

              <div className="px-4 pb-4 md:px-6 md:py-4 md:bg-clinic-surface-low md:border-t md:border-clinic-outline-variant">
                <button
                  type="button"
                  onClick={() => onSelectDoctor(doctor.name, doctor.defaultTreatment)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-whatsapp text-on-whatsapp text-sm font-semibold hover:bg-clinic-primary transition-colors whitespace-nowrap min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinic-primary"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{doctor.shortActionLabel}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
