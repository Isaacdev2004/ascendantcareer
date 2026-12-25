import { sampleResumeForTemplate } from './builder/templates';
import type { ResumeData } from './builder/types';

export type SampleDoc = {
  slug: string;
  title: string;
  kind: 'resume' | 'letter' | 'bio';
  templateId?: string;
  name: string;
  headline: string;
  contact: string;
  summary?: string;
  sections: { heading: string; lines: string[] }[];
  resume?: ResumeData;
  pdf: string;
};

function resumeSample(slug: string, title: string, templateId: string, pdf: string): SampleDoc {
  const resume = sampleResumeForTemplate(templateId);
  return {
    slug,
    title,
    kind: 'resume',
    templateId,
    name: resume.personal.fullName,
    headline: resume.personal.headline || title,
    contact: [resume.personal.location, resume.personal.email, resume.personal.phone].filter(Boolean).join(' · '),
    summary: resume.summary,
    sections: [],
    resume,
    pdf,
  };
}

export const sampleDocs: SampleDoc[] = [
  resumeSample('brandon-francis', 'Executive banner resume', 'executive-banner', '/samples/csuite-resume.pdf'),
  resumeSample('charles-mendoza', 'Teal sidebar resume', 'sidebar-teal', '/samples/professional-resume.pdf'),
  resumeSample('jonathan-hall', 'Centered classic resume', 'classic-center', '/samples/management-resume.pdf'),
  resumeSample('mark-dorsett', 'Executive rail resume', 'executive-rail', '/samples/executive-resume.pdf'),
  resumeSample('allen-smith', 'Professional rail resume', 'professional-rail', '/samples/board-resume.pdf'),
  resumeSample('eileen-davis', 'Entry classic resume', 'entry-classic', '/samples/entry-level-resume.pdf'),
  resumeSample('tammy-phillips', 'Professional banner resume', 'professional-banner', '/samples/professional-resume.pdf'),
  {
    slug: 'executive-biography',
    title: 'Executive biography',
    kind: 'bio',
    name: 'Helen Okonkwo',
    headline: 'Director of Operations, Meridian Home Care',
    contact: 'Illustrative biography for a leadership profile',
    sections: [
      {
        heading: 'Biography',
        lines: [
          'Helen Okonkwo is Director of Operations at Meridian Home Care, where she leads service delivery across nine locations. She joined the organization as a regional manager and later took responsibility for staffing, quality reviews, and operating budgets.',
          'Before Meridian, she worked in health administration roles that required close coordination with clinical leads and family caregivers. She holds an MBA from Calder Business School and a B.S. in Health Administration from Weston College.',
          'Helen is known inside the company for practical operating reviews and for developing managers who can run a site without daily intervention. This biography is an illustrative sample, not a client document.',
        ],
      },
    ],
    pdf: '/samples/executive-biography.pdf',
  },
  {
    slug: 'cover-letter',
    title: 'Cover letter',
    kind: 'letter',
    name: 'Priya Nandakumar',
    headline: 'Application for Senior Financial Analyst',
    contact: 'Chicago, IL · priya.nandakumar@example.com',
    sections: [
      {
        heading: 'Letter',
        lines: [
          'Dear Hiring Manager,',
          'I am applying for the Senior Financial Analyst role. In my current work at Harbor & Pine Retail, I prepare the monthly forecast pack used by regional managers and write the variance notes that explain recurring cost movement.',
          'Before that, I reconciled store-level actuals against plan and briefed finance leadership on the exceptions that needed a decision. I would welcome a conversation about how that reporting work fits your team.',
          'Sincerely,',
          'Priya Nandakumar',
        ],
      },
    ],
    pdf: '/samples/cover-letter.pdf',
  },
];
