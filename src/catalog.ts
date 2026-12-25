export const FLUTTERWAVE_PAY = 'https://flutterwave.com/pay/pzbe7mypgiem';
export const TURNAROUND_NOTE = 'Turnaround is confirmed after you submit your information.';
export const REVISION_NOTE = 'Revision terms are confirmed with you before work begins.';

export type Offer = {
  slug: string;
  title: string;
  priceLabel: string;
  amount: number | null;
  fromPrice?: boolean;
  audience: string;
  summary: string;
  deliverables: string[];
  revisions: string;
  turnaround: string;
  kind: 'resume' | 'addon';
};

export const resumePackages: Offer[] = [
  {
    slug: 'entry-level-resume',
    title: 'Entry-Level Resume',
    priceLabel: '$99',
    amount: 99,
    audience: 'Graduates and early professionals building a first serious resume.',
    summary: 'A clear first resume drawn from education, projects, internships, and early work.',
    deliverables: [
      'A consultation about your background and target role',
      'A resume written from the information you provide',
      'Final files in Word and PDF',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
  },
  {
    slug: 'professional-resume',
    title: 'Professional Resume',
    priceLabel: '$179',
    amount: 179,
    audience: 'Specialists and individual contributors with an established work history.',
    summary: 'A professional resume that leads with relevant experience and results you can discuss.',
    deliverables: [
      'A consultation about your roles and the job you want next',
      'A resume aligned to the postings you share',
      'Final files in Word and PDF',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
  },
  {
    slug: 'management-resume',
    title: 'Management Resume',
    priceLabel: '$249',
    amount: 249,
    audience: 'Managers whose scope includes people, delivery, or operations.',
    summary: 'A management resume that shows team scope, delivery, and operating responsibility.',
    deliverables: [
      'A consultation about leadership scope and target roles',
      'A resume organized around responsibility and results',
      'Final files in Word and PDF',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
  },
  {
    slug: 'executive-resume',
    title: 'Director / Executive Resume',
    priceLabel: '$449',
    amount: 449,
    audience: 'Directors and senior leaders whose remit needs a precise narrative.',
    summary: 'An executive resume built around scope, decisions, and verified contribution.',
    deliverables: [
      'A consultation about leadership scope and the next role',
      'A narrative resume for director and executive searches',
      'Final files in Word and PDF',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
  },
  {
    slug: 'csuite-package',
    title: 'VP / C-Suite Package',
    priceLabel: '$699',
    amount: 699,
    audience: 'Vice presidents and C-suite leaders presenting enterprise-level work.',
    summary: 'A senior package for enterprise leadership, board-facing work, and complex career moves.',
    deliverables: [
      'A consultation about enterprise scope and target roles',
      'A VP or C-suite resume written from your record',
      'Final files in Word and PDF',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
  },
  {
    slug: 'board-package',
    title: 'Board Resume Package',
    priceLabel: 'From $899',
    amount: 899,
    fromPrice: true,
    audience: 'Board candidates presenting governance, oversight, and leadership service.',
    summary: 'A board package. The exact price is confirmed after we review your board brief.',
    deliverables: [
      'A consultation about board targets and governance experience',
      'A board resume written from roles and service you confirm',
      'Final files in Word and PDF',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'resume',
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
    deliverables: [
      'A letter written for the role or direction you name',
      'Language you can send with your resume',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'addon',
  },
  {
    slug: 'linkedin',
    title: 'LinkedIn Optimization',
    priceLabel: '$119',
    amount: 119,
    audience: 'Professionals who want a clearer public profile.',
    summary: 'Headline, About, and experience copy you publish yourself. We never need your password.',
    deliverables: [
      'Headline options',
      'About section draft',
      'Experience copy aligned with your resume',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'addon',
  },
  {
    slug: 'executive-biography',
    title: 'Executive Biography',
    priceLabel: '$149',
    amount: 149,
    audience: 'Leaders who need a biography for a profile, introduction, or board pack.',
    summary: 'A biography written from the career facts you confirm.',
    deliverables: [
      'A biography in the length we agree',
      'Edited final copy',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'addon',
  },
  {
    slug: 'resume-refresh',
    title: 'Resume Refresh',
    priceLabel: '$79',
    amount: 79,
    audience: 'Professionals whose current resume needs a focused update.',
    summary: 'An edit of an existing resume, using only the experience you provide.',
    deliverables: [
      'A review of your current resume',
      'Updated wording and structure',
      'Final files in Word and PDF',
    ],
    revisions: REVISION_NOTE,
    turnaround: TURNAROUND_NOTE,
    kind: 'addon',
  },
  {
    slug: 'career-consultation',
    title: 'Career Consultation',
    priceLabel: '$99',
    amount: 99,
    audience: 'Professionals who want a focused conversation before documents are written.',
    summary: 'A working session about direction, priorities, and which documents to prepare first.',
    deliverables: [
      'A scheduled consultation',
      'Practical next steps for your search',
    ],
    revisions: 'Consultation notes and any follow-up are confirmed when you book.',
    turnaround: TURNAROUND_NOTE,
    kind: 'addon',
  },
];

export const offers: Offer[] = [...resumePackages, ...addonServices];

export function findOffer(slug: string) {
  return offers.find(item => item.slug === slug);
}

export function flutterwaveCheckoutUrl(amount: number) {
  return FLUTTERWAVE_PAY + '?amount=' + encodeURIComponent(String(amount));
}
