export type Language = 'ko' | 'en' | 'zh';

export type SectionId =
  | 'hero'
  | 'apply-top'
  | 'overview'
  | 'corporate'
  | 'culture'
  | 'apply-mid'
  | 'curriculum'
  | 'schedule'
  | 'comparison'
  | 'leadership'
  | 'apply-end';

export interface LocalizedText {
  ko: string;
  en: string;
  zh: string;
}

export interface PhotoItem {
  src: string;
  caption: LocalizedText;
}

export interface CorporateCompany {
  id: 'microsoft' | 'boeing' | 'starbucks' | 'costco' | 'amazon';
  name: LocalizedText;
  subtitle: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  quote: LocalizedText;
  metrics: { label: LocalizedText; value: string }[];
  photos: PhotoItem[];
}

export interface CulturalSpot {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  category: LocalizedText;
}

export interface FacultyMember {
  name: string;
  nationality: LocalizedText;
  education: LocalizedText;
  experience: LocalizedText;
  qualifications: string;
  photo: string;
}

export interface GoogleFormConfig {
  /** Standard Google Form view link (e.g. https://docs.google.com/forms/d/e/.../viewform) */
  viewUrl: string;
  /** Google Form POST endpoint (e.g. https://docs.google.com/forms/d/e/.../formResponse) */
  formResponseUrl: string;
  /** Optional Google Form entry IDs for field mapping */
  entries: {
    parentName: string;
    studentName: string;
    studentGrade: string;
    phone: string;
    email: string;
    preferredTrack: string;
    message: string;
  };
}
