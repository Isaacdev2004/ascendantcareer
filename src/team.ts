import { FOUNDER_NAME, FOUNDER_ROLE, LINKEDIN } from './site';

export type TeamMember = {
  id: string;
  name: string;
  initials: string;
  title: string;
  bio: string;
  linkedin?: string;
  photo?: string;
  founder?: boolean;
};

// Proposed titles. Edit the title strings here if the team confirms different wording before publication.
export const leadershipTeam: TeamMember[] = [
  {
    id: 'victor-o',
    name: FOUNDER_NAME,
    initials: 'VO',
    title: FOUNDER_ROLE,
    bio: 'Victor O. founded Ascendant Career and leads the firm’s career strategy work. Client documents are written from the experience each person provides.',
    linkedin: LINKEDIN,
    photo: '/photos/founder.jpg',
    founder: true,
  },
  {
    id: 'joseph-patrick',
    name: 'Joseph Patrick',
    initials: 'JP',
    title: 'Senior Executive Career Strategist',
    bio: 'Joseph Patrick is listed here as Senior Executive Career Strategist. This title and biography are drafts for the team to confirm before publication.',
  },
  {
    id: 'esther-osho',
    name: 'Esther Osho',
    initials: 'EO',
    title: 'Director of Career Development & Personal Branding',
    bio: 'Esther Osho is listed here as Director of Career Development & Personal Branding. This title and biography are drafts for the team to confirm before publication.',
  },
  {
    id: 'azeez-kolawole',
    name: 'Azeez Kolawole',
    initials: 'AK',
    title: 'Lead Talent & Recruitment Strategy Consultant',
    bio: 'Azeez Kolawole is listed here as Lead Talent & Recruitment Strategy Consultant. This title and biography are drafts for the team to confirm before publication.',
  },
  {
    id: 'florence-lola',
    name: 'Florence Lola',
    initials: 'FL',
    title: 'Head of Client Experience & Career Advisory',
    bio: 'Florence Lola is listed here as Head of Client Experience & Career Advisory. This title and biography are drafts for the team to confirm before publication.',
  },
];
