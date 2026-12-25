export const EMAIL = 'contact@ascendantcareer.com';
export const MAILTO = 'mailto:contact@ascendantcareer.com';
export const LINKEDIN = 'https://www.linkedin.com/in/vickotty/';
export const FOUNDER_NAME = 'Victor O.';
export const FOUNDER_ROLE = 'Founder & Chief Career Strategist';

export const WHATSAPP_NUMBER = '16184406067';
export const WHATSAPP_ENABLED = WHATSAPP_NUMBER.replace(/\D/g, '').length >= 10;
export const WA_LINK = WHATSAPP_ENABLED ? 'https://wa.me/' + WHATSAPP_NUMBER.replace(/\D/g, '') : '';
export const WA_DISPLAY = '+1 618 440 6067';

export const ENQUIRY_SERVICES = [
  'Entry-Level Resume',
  'Professional Resume',
  'Management Resume',
  'Director / Executive Resume',
  'VP / C-Suite Package',
  'Board Resume Package',
  'Cover Letter',
  'LinkedIn Optimization',
  'Executive Biography',
  'Career Consultation',
  'Interview Preparation',
  'Career Coaching',
] as const;

export type EnquiryService = (typeof ENQUIRY_SERVICES)[number];

export const ENQUIRY_PRESET_MAP: Record<string, EnquiryService> = {
  'entry-level-resume': 'Entry-Level Resume',
  'professional-resume': 'Professional Resume',
  'management-resume': 'Management Resume',
  'executive-resume': 'Director / Executive Resume',
  'csuite-package': 'VP / C-Suite Package',
  'board-package': 'Board Resume Package',
  'cover-letter': 'Cover Letter',
  linkedin: 'LinkedIn Optimization',
  'executive-biography': 'Executive Biography',
  'career-consultation': 'Career Consultation',
  'interview-prep': 'Interview Preparation',
  'career-coaching': 'Career Coaching',
  'resume-writing': 'Professional Resume',
};
