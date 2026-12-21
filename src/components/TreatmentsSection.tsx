import {
  AlertCircle,
  ArrowRight,
  HeartPulse,
  ShieldPlus,
  Smile,
} from 'lucide-react';
import {
  DoctorName,
  Treatment,
  TreatmentName,
  TREATMENTS,
} from '../data/clinic';

interface TreatmentsSectionProps {
  onSelectTreatment: (doctor: DoctorName, treatment: TreatmentName) => void;
}

function TreatmentIcon({ icon }: { icon: Treatment['icon'] }) {
  switch (icon) {
    case 'clean':
      return <HeartPulse className="w-5 h-5" aria-hidden="true" />;
    case 'implant':
      return <ShieldPlus className="w-5 h-5" aria-hidden="true" />;
    case 'aligners':
      return <Smile className="w-5 h-5" aria-hidden="true" />;
    case 'urgent':
      return <AlertCircle className="w-5 h-5" aria-hidden="true" />;
  }
}

export function TreatmentsSection({ onSelectTreatment }: TreatmentsSectionProps) {
  return (
    <section
      id="services"
      className="py-12 md:py-16 border-b border-clinic-outline-variant bg-clinic-surface-low scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-7 md:gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-semibold text-clinic-secondary">
              Full-Service Care
            </span>
            <h2 className="font-display font-semibold text-[26px] leading-[1.2] md:text-[36px] md:leading-[1.18] tracking-[-0.02em] text-clinic-ink text-balance">
              Everything from routine cleanings to implants
            </h2>
          </div>
          <p className="text-sm md:text-[15px] text-clinic-ink-muted">
            Select any treatment to pre-fill your WhatsApp inquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 items-stretch">
          {TREATMENTS.map((treatment) => (
            <button
              key={treatment.id}
              type="button"
              onClick={() =>
                onSelectTreatment(
                  treatment.defaultDoctor,
                  treatment.defaultTreatment
                )
              }
              className="group text-left bg-clinic-surface-lowest border border-clinic-outline-variant rounded-md p-5 md:p-6 flex flex-col justify-between gap-4 hover:border-clinic-primary hover:bg-clinic-surface transition-colors h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinic-primary"
            >
              <div className="flex flex-col gap-3">
                <span className="w-10 h-10 rounded-md bg-clinic-surface-variant text-clinic-primary flex items-center justify-center shrink-0">
                  <TreatmentIcon icon={treatment.icon} />
                </span>
                <h3 className="font-display font-semibold text-[20px] leading-[1.25] text-clinic-ink">
                  {treatment.title}
                </h3>
                <p className="text-[15px] leading-[1.5] text-clinic-ink-muted">
                  {treatment.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-whatsapp group-hover:text-clinic-primary transition-colors">
                <span>Inquire on WhatsApp</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
