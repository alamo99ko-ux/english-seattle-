import { GoogleFormConfig } from '../types';

/**
 * Google Forms Integration Configuration
 *
 * To connect your live Google Form:
 * 1. Create a Google Form with fields: Parent Name, Student Name, Grade/Age, Phone, Email, Program Track, Inquiry Notes.
 * 2. Replace `viewUrl` with your Google Form share link (`.../viewform`).
 * 3. Replace `formResponseUrl` with `.../formResponse` and map `entries` (`entry.123456789`).
 *
 * Site administrators can also update this URL directly in-browser via the "Google Form 연동 설정"
 * panel inside the consultation section (saved in localStorage).
 */
export const DEFAULT_GOOGLE_FORM_CONFIG: GoogleFormConfig = {
  viewUrl: '',
  formResponseUrl: '',
  entries: {
    parentName: 'entry.1000001',
    studentName: 'entry.1000002',
    studentGrade: 'entry.1000003',
    phone: 'entry.1000004',
    email: 'entry.1000005',
    preferredTrack: 'entry.1000006',
    message: 'entry.1000007',
  },
};

const STORAGE_KEY = 'ohc_seattle_google_form_config_v1';

export function loadGoogleFormConfig(): GoogleFormConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GOOGLE_FORM_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_GOOGLE_FORM_CONFIG,
      ...parsed,
      entries: {
        ...DEFAULT_GOOGLE_FORM_CONFIG.entries,
        ...(parsed.entries || {}),
      },
    };
  } catch {
    return DEFAULT_GOOGLE_FORM_CONFIG;
  }
}

export function saveGoogleFormConfig(config: GoogleFormConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore storage errors
  }
}

/**
 * Automatically derives the `formResponse` endpoint when a user pastes a standard Google Form URL.
 */
export function normalizeGoogleFormUrls(inputUrl: string): {
  viewUrl: string;
  formResponseUrl: string;
} {
  const trimmed = inputUrl.trim();
  if (!trimmed) {
    return { viewUrl: '', formResponseUrl: '' };
  }
  if (trimmed.includes('/formResponse')) {
    return {
      viewUrl: trimmed.replace('/formResponse', '/viewform'),
      formResponseUrl: trimmed,
    };
  }
  if (trimmed.includes('/viewform')) {
    return {
      viewUrl: trimmed,
      formResponseUrl: trimmed.replace(/\/viewform.*$/, '/formResponse'),
    };
  }
  return {
    viewUrl: trimmed,
    formResponseUrl: '',
  };
}

export const SMS_NUMBERS = [
  {
    display: '010-2441-7870',
    raw: '01024417870',
    label: {
      ko: '입학 · 프로그램 상담 문자',
      en: 'Admissions SMS Desk 1',
      zh: '入学与项目短信咨询 1',
    },
  },
  {
    display: '010-3962-7856',
    raw: '01039627856',
    label: {
      ko: '일정 · 항공 · 기업탐방 상담 문자',
      en: 'Schedule & Tour SMS Desk 2',
      zh: '行程与名企参访短信咨询 2',
    },
  },
] as const;
