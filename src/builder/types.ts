export type ResumeSectionId =
  | 'summary'
  | 'experience'
  | 'achievements'
  | 'skills'
  | 'education'
  | 'certifications';

export type ExperienceItem = {
  id: string;
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  summary?: string;
  bullets: string[];
};

export type EducationItem = {
  id: string;
  school: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  details: string;
};

export type CertificationItem = {
  id: string;
  name: string;
  issuer: string;
  year: string;
};

export type ResumeData = {
  personal: {
    fullName: string;
    headline: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    website: string;
    photo: string;
  };
  summary: string;
  experience: ExperienceItem[];
  achievements: string[];
  skills: string[];
  education: EducationItem[];
  certifications: CertificationItem[];
  sectionOrder: ResumeSectionId[];
  importNotes: string;
};

export type ResumeRecord = {
  id: string;
  title: string;
  templateId: string;
  data: ResumeData;
  updatedAt: string;
};

export const SECTION_LABELS: Record<ResumeSectionId, string> = {
  summary: 'Professional summary',
  experience: 'Employment history',
  achievements: 'Achievements',
  skills: 'Skills',
  education: 'Education',
  certifications: 'Certifications',
};

export function newId() {
  return Math.random().toString(36).slice(2, 10);
}

export function emptyResume(): ResumeData {
  return {
    personal: {
      fullName: '',
      headline: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
      photo: '',
    },
    summary: '',
    experience: [],
    achievements: [],
    skills: [],
    education: [],
    certifications: [],
    sectionOrder: ['summary', 'experience', 'achievements', 'skills', 'education', 'certifications'],
    importNotes: '',
  };
}

export function tightenWording(text: string) {
  return text
    .replace(/\bI\s+/g, '')
    .replace(/\b(responsible for|duties included|tasked with)\s+/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}
