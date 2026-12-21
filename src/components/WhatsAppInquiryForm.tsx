import { RefObject, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  DOCTOR_OPTIONS,
  DoctorName,
  InquiryDraft,
  TIME_OPTIONS,
  TimeSlot,
  TREATMENT_OPTIONS,
  TreatmentName,
} from '../data/clinic';

interface WhatsAppInquiryFormProps {
  draft: InquiryDraft;
  onChange: (next: InquiryDraft) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
  highlighted: boolean;
}

export function WhatsAppInquiryForm({
  draft,
  onChange,
  nameInputRef,
  highlighted,
}: WhatsAppInquiryFormProps) {
  const [nameError, setNameError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const message = buildWhatsAppMessage(draft);
  const waUrl = buildWhatsAppUrl(message);

  function updateField<K extends keyof InquiryDraft>(
    key: K,
    value: InquiryDraft[K]
  ) {
    if (key === 'name' && nameError) {
      setNameError('');
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
    onChange({ ...draft, [key]: value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.name.trim()) {
      setNameError('Please enter your name so our front desk can greet you.');
      nameInputRef.current?.focus();
      return;
    }
    setNameError('');
    setSubmittedUrl(waUrl);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      id="whatsapp-inquiry"
      className={`lg:col-span-5 bg-clinic-surface-lowest border rounded-md p-5 md:p-6 flex flex-col gap-5 scroll-mt-20 transition-colors ${
        highlighted
          ? 'border-whatsapp ring-2 ring-whatsapp/20'
          : 'border-clinic-outline-variant'
      }`}
    >
      <div className="flex flex-col gap-1.5 border-b border-clinic-outline-variant pb-4">
        <div className="flex items-center gap-2 text-whatsapp">
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="text-xs font-semibold">Instant WhatsApp Inquiry</span>
        </div>
        <h3 className="font-display font-semibold text-[24px] leading-[1.22] tracking-[-0.015em] text-clinic-ink">
          Send a booking message
        </h3>
        <p className="text-[15px] leading-[1.45] text-clinic-ink-muted">
          Fill in your details below and we will prepare your WhatsApp message ready to send.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-clinic-ink">Your full name</span>
          <input
            ref={nameInputRef}
            type="text"
            value={draft.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="e.g. Jordan Alvarez"
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? 'wa-name-error' : undefined}
            className={`w-full px-3.5 py-2.5 rounded-md bg-clinic-surface border text-[15px] text-clinic-ink placeholder:text-clinic-ink-muted/70 focus:outline-none focus:ring-2 transition-colors ${
              nameError
                ? 'border-[#BA1A1A] focus:border-[#BA1A1A] focus:ring-[#BA1A1A]/20'
                : 'border-clinic-outline-variant focus:border-clinic-primary focus:ring-clinic-primary/20'
            }`}
          />
          {nameError ? (
            <span id="wa-name-error" role="alert" className="text-xs font-medium text-[#BA1A1A]">
              {nameError}
            </span>
          ) : null}
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-clinic-ink">Preferred doctor</span>
            <select
              value={draft.doctor}
              onChange={(e) => updateField('doctor', e.target.value as DoctorName)}
              className="w-full px-3 py-2.5 rounded-md bg-clinic-surface border border-clinic-outline-variant text-[15px] text-clinic-ink focus:outline-none focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20"
            >
              {DOCTOR_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-clinic-ink">Preferred time</span>
            <select
              value={draft.time}
              onChange={(e) => updateField('time', e.target.value as TimeSlot)}
              className="w-full px-3 py-2.5 rounded-md bg-clinic-surface border border-clinic-outline-variant text-[15px] text-clinic-ink focus:outline-none focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20"
            >
              {TIME_OPTIONS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-clinic-ink">Reason for visit</span>
          <select
            value={draft.treatment}
            onChange={(e) => updateField('treatment', e.target.value as TreatmentName)}
            className="w-full px-3 py-2.5 rounded-md bg-clinic-surface border border-clinic-outline-variant text-[15px] text-clinic-ink focus:outline-none focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20"
          >
            {TREATMENT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-clinic-ink">Quick note (optional)</span>
          <textarea
            rows={2}
            value={draft.note}
            onChange={(e) => updateField('note', e.target.value)}
            placeholder="Any symptoms, insurance questions, or preferred day..."
            className="w-full px-3.5 py-2 rounded-md bg-clinic-surface border border-clinic-outline-variant text-[15px] text-clinic-ink placeholder:text-clinic-ink-muted/70 focus:outline-none focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20 resize-none"
          />
        </label>

        {/* Live WhatsApp Message Preview */}
        <div className="bg-whatsapp-container border border-clinic-outline-variant rounded-md p-3.5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-on-whatsapp-container">
              WhatsApp message preview
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-xs font-semibold text-on-whatsapp-container hover:text-clinic-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <p className="text-[14px] leading-[1.48] text-on-whatsapp-container">
            {message}
          </p>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-whatsapp text-on-whatsapp text-sm font-semibold hover:bg-clinic-primary transition-colors min-h-[46px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinic-primary"
        >
          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Prepare WhatsApp Inquiry</span>
        </button>

        {submittedUrl ? (
          <div
            role="status"
            className="bg-clinic-surface-low border border-clinic-primary rounded-md p-4 flex flex-col gap-3"
          >
            <p className="text-sm text-clinic-ink leading-[1.45]">
              Your message for <span className="font-semibold">{draft.doctor}</span> is ready to send via WhatsApp.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-whatsapp text-on-whatsapp text-xs font-semibold hover:bg-clinic-primary transition-colors whitespace-nowrap"
              >
                <span>Open WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md bg-clinic-surface-lowest border border-clinic-outline-variant text-xs font-semibold text-clinic-primary hover:bg-clinic-surface-container transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{copied ? 'Copied message' : 'Copy text'}</span>
              </button>
            </div>
          </div>
        ) : null}
      </form>
    </div>
  );
}
