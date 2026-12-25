export const FLUTTERWAVE_PAY = 'https://flutterwave.com/pay/pzbe7mypgiem';
export const TURNAROUND_NOTE = 'Turnaround is confirmed after you submit your information.';
export const REVISION_NOTE = 'Revision terms are confirmed with you before work begins.';

export type OfferFaq = { q: string; a: string };

export type Offer = {
  slug: string;
  title: string;
  priceLabel: string;
  amount: number | null;
  fromPrice?: boolean;
  audience: string;
  summary: string;
  included: string[];
  deliverables: string[];
  revisions: string;
  turnaround: string;
  kind: 'resume' | 'addon';
  faqs: OfferFaq[];
};

const sharedFaqs: OfferFaq[] = [
  {
    q: 'Does this price include a job or interview guarantee?',
    a: 'No. The fee covers the writing service. Interviews, offers, and salary decisions stay with employers.',
  },
  {
    q: 'When is turnaround confirmed?',
    a: TURNAROUND_NOTE,
  },
  {
    q: 'Will you add experience I did not provide?',
    a: 'No. Titles, dates, employers, degrees, and results must come from you.',
  },
];

export const resumePackages: Offer[] = [
  {
    slug: 'entry-level-resume',
    title: 'Entry-Level Resume',
    priceLabel: '$99',
    amount: 99,
    audience: 'Graduates, students, and early professionals building a first serious resume.',
    summary: 'A clear first resume drawn from education, projects, internships, and early work.',
    included: [
      'A consultation about your background and the role you want',
      'A resume written from education, projects, internships, and early work you provide',
      'Editing within the revision terms agreed before work starts',
    ],
    deliverables: [
      'A finished entry-level resume',
      'Word and PDF files',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
    faqs: [
      { q: 'I have little work history. Can you still write a resume?', a: 'Yes. We use education, projects, internships, volunteering, and part-time work you confirm.' },
      ...sharedFaqs,
    ],
  },
  {
    slug: 'professional-resume',
    title: 'Professional Resume',
    priceLabel: '$179',
    amount: 179,
    audience: 'Specialists and individual contributors with an established work history.',
    summary: 'A professional resume that leads with relevant experience and results you can discuss.',
    included: [
      'A consultation about your roles and the job you want next',
      'A resume aligned to the postings you share',
      'Editing within the revision terms agreed before work starts',
    ],
    deliverables: [
      'A finished professional resume',
      'Word and PDF files',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
    faqs: [
      { q: 'Should I send job postings?', a: 'Yes, if you have them. They help us decide which confirmed experience to lead with.' },
      ...sharedFaqs,
    ],
  },
  {
    slug: 'management-resume',
    title: 'Management Resume',
    priceLabel: '$249',
    amount: 249,
    audience: 'Managers whose scope includes people, delivery, or operations.',
    summary: 'A management resume that shows team scope, delivery, and operating responsibility.',
    included: [
      'A consultation about leadership scope and target roles',
      'A resume organized around responsibility and results you confirm',
      'Editing within the revision terms agreed before work starts',
    ],
    deliverables: [
      'A finished management resume',
      'Word and PDF files',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
    faqs: [
      { q: 'What if I manage people and still do individual work?', a: 'We present both, using the scope and results you provide, so the next role is easy to understand.' },
      ...sharedFaqs,
    ],
  },
  {
    slug: 'executive-resume',
    title: 'Director / Executive Resume',
    priceLabel: '$449',
    amount: 449,
    audience: 'Directors and senior leaders whose remit needs a precise narrative.',
    summary: 'An executive resume built around scope, decisions, and verified contribution.',
    included: [
      'A consultation about leadership scope and the next role',
      'A narrative resume for director and executive searches',
      'Editing within the revision terms agreed before work starts',
    ],
    deliverables: [
      'A finished director or executive resume',
      'Word and PDF files',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
    faqs: [
      { q: 'Is this the same as a C-suite package?', a: 'No. This package is for director and executive searches. VP and C-suite work is a separate package.' },
      ...sharedFaqs,
    ],
  },
  {
    slug: 'csuite-package',
    title: 'VP / C-Suite Package',
    priceLabel: '$699',
    amount: 699,
    audience: 'Vice presidents and C-suite leaders presenting enterprise-level work.',
    summary: 'A senior package for enterprise leadership, board-facing work, and complex career moves.',
    included: [
      'A consultation about enterprise scope and target roles',
      'A VP or C-suite resume written from your record',
      'Editing within the revision terms agreed before work starts',
    ],
    deliverables: [
      'A finished VP or C-suite resume',
      'Word and PDF files',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
    faqs: [
      { q: 'Does this include a board resume?', a: 'This package is for VP and C-suite roles. Board documents are quoted in the Board Resume Package.' },
      ...sharedFaqs,
    ],
  },
  {
    slug: 'board-package',
    title: 'Board Resume Package',
    priceLabel: 'From $899',
    amount: 899,
    fromPrice: true,
    audience: 'Board candidates presenting governance, oversight, and leadership service.',
    summary: 'A board package. The exact price is confirmed after we review your board brief.',
    included: [
      'A consultation about board targets and governance experience',
      'A board resume written from roles and service you confirm',
      'Editing within the revision terms agreed before work starts',
    ],
    deliverables: [
      'A finished board resume',
      'Word and PDF files',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
    faqs: [
      { q: 'Why does this package start at $899?', a: 'Board briefs vary. $899 is the starting price. The exact amount is confirmed after we review your brief.' },
      ...sharedFaqs,
    ],
  },
];

export const addonServices: Offer[] = [
  {
    slug: 'cover-letter',
    title: 'Cover Letter',
    priceLabel: '$59',
    amount: 59,
    audience: 'Applicants who need a letter for one role or one kind of role.',
    summary: 'A letter that connects your confirmed experience to a specific opportunity.',
    included: [
      'A letter written for the role or direction you name',
      'Tone matched to the posting or employer you share',
    ],
    deliverables: [
      'A finished cover letter',
      'A file you can send with your resume',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'addon',
    faqs: [
      { q: 'Do I need a job posting?', a: 'A posting helps. If you do not have one, tell us the kind of role you are approaching.' },
      ...sharedFaqs,
    ],
  },
  {
    slug: 'linkedin',
    title: 'LinkedIn Optimization',
    priceLabel: '$119',
    amount: 119,
    audience: 'Professionals who want a clearer public profile.',
    summary: 'Headline, About, and experience copy you publish yourself. We never need your password.',
    included: [
      'Headline options',
      'An About section draft',
      'Experience copy aligned with the resume details you confirm',
    ],
    deliverables: [
      'Copy you can paste into your own LinkedIn profile',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'addon',
    faqs: [
      { q: 'Do you need my LinkedIn login?', a: 'No. We write the copy and you publish it.' },
      ...sharedFaqs,
    ],
  },
  {
    slug: 'executive-biography',
    title: 'Executive Biography',
    priceLabel: '$149',
    amount: 149,
    audience: 'Leaders who need a biography for a profile, introduction, or board pack.',
    summary: 'A biography written from the career facts you confirm.',
    included: [
      'A conversation about where the biography will appear',
      'A draft in the length we agree',
    ],
    deliverables: [
      'Edited final biography copy',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'addon',
    faqs: [
      { q: 'How long is the biography?', a: 'Length is agreed before writing, based on where the biography will be used.' },
      ...sharedFaqs,
    ],
  },
  {
    slug: 'resume-refresh',
    title: 'Resume Refresh',
    priceLabel: '$79',
    amount: 79,
    audience: 'Professionals whose current resume needs a focused update.',
    summary: 'An edit of an existing resume, using only the experience you provide.',
    included: [
      'A review of your current resume',
      'Updated wording and structure',
    ],
    deliverables: [
      'An updated resume',
      'Word and PDF files',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'addon',
    faqs: [
      { q: 'Is a refresh the same as a full rewrite?', a: 'No. A refresh updates an existing resume. A full package is the better fit if the document needs to be rebuilt.' },
      ...sharedFaqs,
    ],
  },
  {
    slug: 'career-consultation',
    title: 'Career Consultation',
    priceLabel: '$99',
    amount: 99,
    audience: 'Professionals who want a focused conversation before documents are written.',
    summary: 'A working session about direction, priorities, and which documents to prepare first.',
    included: [
      'A scheduled consultation',
      'A discussion of your target and constraints',
    ],
    deliverables: [
      'Practical next steps for your search',
    ],
    revisions: 'Consultation notes and any follow-up are confirmed when you book.',
    turnaround: TURNAROUND_NOTE,
    kind: 'addon',
    faqs: [
      { q: 'Is this a job placement service?', a: 'No. The consultation helps you decide direction and documents. Hiring decisions stay with employers.' },
      ...sharedFaqs,
    ],
  },
];

export const offers: Offer[] = [...resumePackages, ...addonServices];

export function findOffer(slug: string) {
  return offers.find(item => item.slug === slug);
}

export function flutterwaveCheckoutUrl(amount: number) {
  return FLUTTERWAVE_PAY + '?amount=' + encodeURIComponent(String(amount));
}
