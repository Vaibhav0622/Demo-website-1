import { useEffect, useRef, useState } from 'react';
import { ClinicMap } from './components/ClinicMap';
import { DoctorsSection } from './components/DoctorsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileStickyBar } from './components/MobileStickyBar';
import { TreatmentsSection } from './components/TreatmentsSection';
import { WhatsAppInquiryForm } from './components/WhatsAppInquiryForm';
import {
  DEFAULT_INQUIRY,
  DoctorName,
  InquiryDraft,
  TreatmentName,
} from './data/clinic';

const DRAFT_STORAGE_KEY = 'alder_grove_inquiry_draft_v1';

function loadInitialDraft(): InquiryDraft {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return DEFAULT_INQUIRY;
    const parsed = JSON.parse(raw) as Partial<InquiryDraft>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : DEFAULT_INQUIRY.name,
      doctor: parsed.doctor || DEFAULT_INQUIRY.doctor,
      time: parsed.time || DEFAULT_INQUIRY.time,
      treatment: parsed.treatment || DEFAULT_INQUIRY.treatment,
      note: typeof parsed.note === 'string' ? parsed.note : DEFAULT_INQUIRY.note,
    };
  } catch {
    return DEFAULT_INQUIRY;
  }
}

export default function App() {
  const [draft, setDraft] = useState<InquiryDraft>(loadInitialDraft);
  const [highlighted, setHighlighted] = useState(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }, [draft]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  function prefillAndFocusInquiry(doctor: DoctorName, treatment: TreatmentName) {
    setDraft((prev) => ({ ...prev, doctor, treatment }));
    setHighlighted(true);

    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlighted(false);
    }, 1800);

    const formEl = document.getElementById('whatsapp-inquiry');
    formEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-clinic-surface text-clinic-ink pb-16 md:pb-0">
      <Header />

      <main className="flex-1 flex flex-col">
        <Hero />

        <DoctorsSection onSelectDoctor={prefillAndFocusInquiry} />

        <TreatmentsSection onSelectTreatment={prefillAndFocusInquiry} />

        <section
          id="map-section"
          className="py-12 md:py-16 bg-clinic-surface scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <ClinicMap />
            <WhatsAppInquiryForm
              draft={draft}
              onChange={setDraft}
              nameInputRef={nameInputRef}
              highlighted={highlighted}
            />
          </div>
        </section>
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
}
