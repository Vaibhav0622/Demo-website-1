export type DoctorName =
  | 'First Available Doctor'
  | 'Dr. Priya Nair, DDS'
  | 'Dr. Marcus Vance, DMD'
  | 'Dr. Elena Rostova, DDS';

export type TreatmentName =
  | 'Routine Checkup & Cleaning'
  | 'Toothache / Emergency'
  | 'Implants & Crowns'
  | 'Clear Aligners / Braces'
  | 'Cosmetic Consultation';

export type TimeSlot =
  | 'Morning (8:30–12:00)'
  | 'Afternoon (12:00–4:00)'
  | 'Evening (4:00–6:30)';

export interface Doctor {
  id: string;
  name: Exclude<DoctorName, 'First Available Doctor'>;
  shortActionLabel: string;
  specialty: string;
  specialtyMobile: string;
  credentials: string;
  credentialsMobile: string;
  bio: string;
  bioMobile: string;
  schedule: string;
  scheduleMobile: string;
  languages: string;
  languagesMobile: string;
  defaultTreatment: TreatmentName;
  imageUrl: string;
  imageAlt: string;
}

export interface Treatment {
  id: string;
  title: string;
  description: string;
  defaultDoctor: DoctorName;
  defaultTreatment: TreatmentName;
  icon: 'clean' | 'implant' | 'aligners' | 'urgent';
}

export interface InquiryDraft {
  name: string;
  doctor: DoctorName;
  time: TimeSlot;
  treatment: TreatmentName;
  note: string;
}

export const CLINIC = {
  name: 'Alder & Grove Dental',
  shortName: 'Alder & Grove',
  phoneDisplay: '+1 (555) 234-8900',
  whatsappNumber: '15552348900',
  hoursShort: 'Mon–Sat · 8:30–18:30',
  hoursFull: 'Mon–Sat 8:30 AM – 6:30 PM',
  addressShort: '412 Alder St, Suite 2B',
  addressCompact: '412 Alder St, 2B',
  addressFull: '412 Alder Street, Suite 2B, Portland, OR 97205',
  parkingNote: 'Free 2-hour patient parking behind the courtyard.',
  googleMapsUrl: 'https://maps.google.com/?q=412+Alder+Street+Portland+OR+97205',
  heroImageUrl: '/src/assets/images/hero_dental_clinic_1797786476868.jpg',
  heroImageAlt:
    'Sunlit reception and consultation lounge at Alder & Grove Dental with warm white oak slats, travertine desk, and indoor plants',
} as const;

export const DOCTORS: Doctor[] = [
  {
    id: 'priya-nair',
    name: 'Dr. Priya Nair, DDS',
    shortActionLabel: 'Book with Dr. Nair',
    specialty: 'General & Cosmetic Dentistry',
    specialtyMobile: 'General & Cosmetic',
    credentials: '12 yrs exp · NYU Dentistry',
    credentialsMobile: '12 yrs exp · NYU',
    bio: 'Specializes in gentle family checkups, composite bonding, and natural porcelain veneers with a calm, unhurried chairside approach.',
    bioMobile: 'Gentle family checkups, composite bonding, and porcelain veneers.',
    schedule: 'Mon–Fri · 8:30 AM – 5:00 PM',
    scheduleMobile: 'Mon–Fri · 8:30–17:00',
    languages: 'English, Hindi, Malayalam',
    languagesMobile: 'EN / HI / ML',
    defaultTreatment: 'Routine Checkup & Cleaning',
    imageUrl: '/src/assets/images/doctor_priya_nair_1797786479452.jpg',
    imageAlt: 'Portrait of Dr. Priya Nair, DDS wearing deep forest teal scrubs',
  },
  {
    id: 'marcus-vance',
    name: 'Dr. Marcus Vance, DMD',
    shortActionLabel: 'Book with Dr. Vance',
    specialty: 'Implantology & Oral Surgery',
    specialtyMobile: 'Implants & Oral Surgery',
    credentials: '14 yrs exp · UCSF Dentistry',
    credentialsMobile: '14 yrs exp · UCSF',
    bio: 'Focuses on 3D-guided dental implants, painless wisdom tooth extractions, and full-arch ceramic restorations.',
    bioMobile: '3D-guided dental implants, gentle extractions, and ceramic crowns.',
    schedule: 'Tue–Sat · 9:00 AM – 6:30 PM',
    scheduleMobile: 'Tue–Sat · 9:00–18:30',
    languages: 'English, Spanish',
    languagesMobile: 'EN / ES',
    defaultTreatment: 'Implants & Crowns',
    imageUrl: '/src/assets/images/doctor_marcus_vance_1797786478481.jpg',
    imageAlt: 'Portrait of Dr. Marcus Vance, DMD wearing deep forest teal scrubs',
  },
  {
    id: 'elena-rostova',
    name: 'Dr. Elena Rostova, DDS',
    shortActionLabel: 'Book with Dr. Rostova',
    specialty: 'Orthodontics & Aligners',
    specialtyMobile: 'Orthodontics & Aligners',
    credentials: '9 yrs exp · U-Michigan MS',
    credentialsMobile: '9 yrs exp · U-Michigan',
    bio: 'Designs custom clear aligner plans and low-profile braces for teens and adults, using radiation-free 3D digital scans.',
    bioMobile: 'Custom clear aligners and braces for teens and adults using 3D scans.',
    schedule: 'Mon, Wed, Fri, Sat · 9:00–5:30',
    scheduleMobile: 'M/W/F/Sa · 9:00–17:30',
    languages: 'English, Russian',
    languagesMobile: 'EN / RU',
    defaultTreatment: 'Clear Aligners / Braces',
    imageUrl: '/src/assets/images/doctor_elena_rostova_1797786479132.jpg',
    imageAlt: 'Portrait of Dr. Elena Rostova, DDS wearing deep forest teal scrubs',
  },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'family-checkups',
    title: 'Family Checkups',
    description: 'Digital low-dose X-rays, ultrasonic cleanings, and pediatric exams.',
    defaultDoctor: 'First Available Doctor',
    defaultTreatment: 'Routine Checkup & Cleaning',
    icon: 'clean',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    description: '3D-guided titanium implants and natural-shade ceramic crowns.',
    defaultDoctor: 'Dr. Marcus Vance, DMD',
    defaultTreatment: 'Implants & Crowns',
    icon: 'implant',
  },
  {
    id: 'clear-aligners',
    title: 'Clear Aligners',
    description: 'Discreet aligner trays and ceramic braces for teens and adults.',
    defaultDoctor: 'Dr. Elena Rostova, DDS',
    defaultTreatment: 'Clear Aligners / Braces',
    icon: 'aligners',
  },
  {
    id: 'urgent-relief',
    title: 'Urgent Relief',
    description: 'Same-day assessment for toothaches, chipped teeth, or lost crowns.',
    defaultDoctor: 'Dr. Priya Nair, DDS',
    defaultTreatment: 'Toothache / Emergency',
    icon: 'urgent',
  },
];

export const DOCTOR_OPTIONS: { value: DoctorName; label: string }[] = [
  { value: 'First Available Doctor', label: 'First Available' },
  { value: 'Dr. Priya Nair, DDS', label: 'Dr. Priya Nair, DDS' },
  { value: 'Dr. Marcus Vance, DMD', label: 'Dr. Marcus Vance, DMD' },
  { value: 'Dr. Elena Rostova, DDS', label: 'Dr. Elena Rostova, DDS' },
];

export const TIME_OPTIONS: TimeSlot[] = [
  'Morning (8:30–12:00)',
  'Afternoon (12:00–4:00)',
  'Evening (4:00–6:30)',
];

export const TREATMENT_OPTIONS: TreatmentName[] = [
  'Routine Checkup & Cleaning',
  'Toothache / Emergency',
  'Implants & Crowns',
  'Clear Aligners / Braces',
  'Cosmetic Consultation',
];

export const DEFAULT_INQUIRY: InquiryDraft = {
  name: '',
  doctor: 'First Available Doctor',
  time: 'Morning (8:30–12:00)',
  treatment: 'Routine Checkup & Cleaning',
  note: '',
};

export function buildWhatsAppMessage(draft: InquiryDraft): string {
  const trimmedName = draft.name.trim();
  const trimmedNote = draft.note.trim();

  let msg = 'Hello Alder & Grove Dental, ';
  if (trimmedName) {
    msg += `my name is ${trimmedName}. `;
  }
  msg += `I'd like to inquire about ${draft.treatment} with ${draft.doctor} (${draft.time}).`;
  if (trimmedNote) {
    msg += ` Note: ${trimmedNote}`;
  }
  return msg;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
