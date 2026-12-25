export type ResumeTemplate = {
  id: string;
  name: string;
  description: string;
};

export const resumeTemplates: ResumeTemplate[] = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'A traditional single-column resume with clear section rules.',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'A quieter layout for director, VP, and board documents.',
  },
  {
    id: 'compact',
    name: 'Compact',
    description: 'A tighter layout for early-career and professional resumes.',
  },
];
