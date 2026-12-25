export type SampleDoc = {
  slug: string;
  title: string;
  kind: 'resume' | 'letter' | 'bio';
  name: string;
  headline: string;
  contact: string;
  summary?: string;
  sections: { heading: string; lines: string[] }[];
  pdf: string;
};

export const sampleDocs: SampleDoc[] = [
  {
    slug: 'entry-level',
    title: 'Entry-level resume',
    kind: 'resume',
    name: 'Jordan Hale',
    headline: 'Operations assistant',
    contact: 'Austin, TX · jordan.hale@example.com · 555-0148',
    summary: 'Recent graduate with internship experience in scheduling, customer follow-up, and spreadsheet reporting. Seeking an entry-level operations role.',
    sections: [
      {
        heading: 'Experience',
        lines: [
          'Operations Intern · 2025 · Northline Supply, Austin, TX',
          'Prepared weekly shipment logs for a 12-person warehouse team and flagged late orders the same day.',
          'Updated customer records after delivery calls and kept the shared tracker current for supervisors.',
          'Campus Desk Assistant · 2023–2025 · Westbridge College, Austin, TX',
          'Scheduled advising appointments and answered routine questions for first-year students.',
        ],
      },
      {
        heading: 'Education',
        lines: ['B.A. Business Administration · 2025 · Westbridge College'],
      },
      {
        heading: 'Skills',
        lines: ['Excel, Google Sheets, calendar management, customer email, inventory logs'],
      },
    ],
    pdf: '/samples/entry-level-resume.pdf',
  },
  {
    slug: 'professional',
    title: 'Professional resume',
    kind: 'resume',
    name: 'Priya Nandakumar',
    headline: 'Senior financial analyst',
    contact: 'Chicago, IL · priya.nandakumar@example.com · linkedin.com/in/example-priya',
    summary: 'Financial analyst with seven years in forecasting, monthly close support, and variance reporting for multi-site operations.',
    sections: [
      {
        heading: 'Experience',
        lines: [
          'Senior Financial Analyst · 2021–Present · Harbor & Pine Retail, Chicago, IL',
          'Built the monthly forecast pack used by regional managers across 18 stores.',
          'Reduced close commentary time by standardizing variance notes for recurring cost lines.',
          'Financial Analyst · 2018–2021 · Harbor & Pine Retail, Chicago, IL',
          'Reconciled store-level actuals against plan and prepared briefing notes for finance leadership.',
        ],
      },
      {
        heading: 'Education',
        lines: ['B.S. Accounting · 2018 · Lakeview University'],
      },
      {
        heading: 'Skills',
        lines: ['Forecasting, variance analysis, Excel modeling, month-end reporting, stakeholder briefings'],
      },
    ],
    pdf: '/samples/professional-resume.pdf',
  },
  {
    slug: 'management',
    title: 'Management resume',
    kind: 'resume',
    name: 'Marcus Ellison',
    headline: 'Customer operations manager',
    contact: 'Atlanta, GA · marcus.ellison@example.com · 555-0192',
    summary: 'Operations manager leading a support and fulfillment team, with a record of service levels, coaching, and process repair.',
    sections: [
      {
        heading: 'Experience',
        lines: [
          'Customer Operations Manager · 2020–Present · Field & Co., Atlanta, GA',
          'Lead 14 specialists handling order issues, replacements, and account escalations.',
          'Raised first-response completion by rewriting the intake checklist and daily huddle.',
          'Team Supervisor · 2016–2020 · Field & Co., Atlanta, GA',
          'Coached new hires and published the weekly quality sample for leadership review.',
        ],
      },
      {
        heading: 'Education',
        lines: ['B.A. Communications · 2015 · Redmont State'],
      },
      {
        heading: 'Skills',
        lines: ['Team leadership, SLA reporting, coaching, process documentation, workforce planning'],
      },
    ],
    pdf: '/samples/management-resume.pdf',
  },
  {
    slug: 'executive',
    title: 'Executive resume',
    kind: 'resume',
    name: 'Helen Okonkwo',
    headline: 'Director of operations',
    contact: 'Dallas, TX · helen.okonkwo@example.com',
    summary: 'Operations director accountable for multi-site service delivery, budget control, and leadership bench strength.',
    sections: [
      {
        heading: 'Experience',
        lines: [
          'Director of Operations · 2019–Present · Meridian Home Care, Dallas, TX',
          'Direct operations across 9 locations and a regional management team of 11.',
          'Reset the staffing model after turnover rose, then held coverage through the following two quarters.',
          'Regional Manager · 2014–2019 · Meridian Home Care, Houston, TX',
          'Oversaw four sites and introduced a weekly operating review used by the director team.',
        ],
      },
      {
        heading: 'Education',
        lines: ['MBA · 2014 · Calder Business School', 'B.S. Health Administration · 2009 · Weston College'],
      },
      {
        heading: 'Skills',
        lines: ['Multi-site operations, budgeting, leadership development, service quality, executive reporting'],
      },
    ],
    pdf: '/samples/executive-resume.pdf',
  },
  {
    slug: 'csuite',
    title: 'C-suite resume',
    kind: 'resume',
    name: 'David Brennan',
    headline: 'Chief operating officer',
    contact: 'Boston, MA · david.brennan@example.com',
    summary: 'COO with responsibility for operating cadence, cross-functional delivery, and integration after growth.',
    sections: [
      {
        heading: 'Experience',
        lines: [
          'Chief Operating Officer · 2018–Present · Northbridge Analytics, Boston, MA',
          'Lead operations, client delivery, and internal planning for a 220-person firm.',
          'Installed a monthly operating review that joined sales forecasts to delivery capacity.',
          'VP, Client Delivery · 2013–2018 · Northbridge Analytics, Boston, MA',
          'Built the delivery management layer and standardized project reviews for enterprise accounts.',
        ],
      },
      {
        heading: 'Education',
        lines: ['MBA · 2011 · Eastmere University', 'B.A. Economics · 2006 · Eastmere University'],
      },
      {
        heading: 'Skills',
        lines: ['Operating cadence, executive leadership, integration, capacity planning, board reporting'],
      },
    ],
    pdf: '/samples/csuite-resume.pdf',
  },
  {
    slug: 'board',
    title: 'Board of Directors resume',
    kind: 'resume',
    name: 'Amara Voss',
    headline: 'Board director and former CFO',
    contact: 'New York, NY · amara.voss@example.com',
    summary: 'Former CFO offering audit, risk, and capital-allocation experience for boards that need financial oversight.',
    sections: [
      {
        heading: 'Board service',
        lines: [
          'Independent Director · 2022–Present · Linden Mutual Foundation',
          'Serve on the audit committee and review quarterly investment and reserve reports.',
          'Advisory Board Member · 2019–2022 · East River Skills Fund',
          'Advised on grant controls and annual budget presentation to trustees.',
        ],
      },
      {
        heading: 'Executive experience',
        lines: [
          'Chief Financial Officer · 2012–2021 · Pellham Instruments, Newark, NJ',
          'Led finance, treasury, and external reporting for a manufacturer selling in North America and Europe.',
        ],
      },
      {
        heading: 'Education',
        lines: ['CPA · Illinois', 'MBA · 2004 · Harlow University', 'B.S. Accounting · 1999 · Harlow University'],
      },
    ],
    pdf: '/samples/board-resume.pdf',
  },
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
