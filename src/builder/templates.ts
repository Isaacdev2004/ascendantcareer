import { emptyResume, type ResumeData } from './types';

export type ResumeTemplate = {
  id: string;
  name: string;
  description: string;
};

export const resumeTemplates: ResumeTemplate[] = [
  {
    id: 'executive-banner',
    name: 'Executive Banner',
    description: 'A full-width color header, a professional summary, two-column competencies, and a detailed experience section.',
  },
  {
    id: 'sidebar-teal',
    name: 'Teal Sidebar',
    description: 'A photo, contact, summary, and skills column beside work history, education, and accomplishments.',
  },
  {
    id: 'classic-center',
    name: 'Centered Classic',
    description: 'A centered name and monogram, with experience dates on the left and achievements on the right.',
  },
  {
    id: 'executive-rail',
    name: 'Executive Rail',
    description: 'A two-column executive layout with summary and experience on the left, and photo, contact, and skills on the right.',
  },
  {
    id: 'professional-rail',
    name: 'Professional Rail',
    description: 'A two-column professional layout with qualifications and work history beside photo, contact, skills, and education.',
  },
  {
    id: 'entry-classic',
    name: 'Entry Classic',
    description: 'A centered first-resume layout with dated work history, two-column skills, education, and certifications.',
  },
  {
    id: 'professional-banner',
    name: 'Professional Banner',
    description: 'A color header with initials, dated work history, two-column skills, and education.',
  },
];

const LEGACY_TEMPLATE_MAP: Record<string, string> = {
  classic: 'professional-banner',
  compact: 'entry-classic',
  'entry-level': 'entry-classic',
  professional: 'professional-banner',
  management: 'classic-center',
  executive: 'executive-rail',
  csuite: 'executive-banner',
  board: 'sidebar-teal',
};

export function resolveTemplateId(templateId: string) {
  if (resumeTemplates.some(item => item.id === templateId)) return templateId;
  return LEGACY_TEMPLATE_MAP[templateId] ?? 'professional-banner';
}

function personal(fields: Partial<ResumeData['personal']>): ResumeData['personal'] {
  return { ...emptyResume().personal, ...fields };
}

export function sampleResumeForTemplate(templateId: string): ResumeData {
  const id = resolveTemplateId(templateId);
  const base = emptyResume();

  if (id === 'executive-banner') {
    return {
      ...base,
      personal: personal({
        fullName: 'Brandon Francis',
        headline: '',
        email: 'francis.brandon@gmail.com',
        phone: '734.649.1926',
        location: 'Ann Arbor, Michigan',
        linkedin: 'linkedin.com/in/brandon-francis-md-mph-b86393bb',
      }),
      summary: 'Accomplished physician executive with progressive leadership experience directing enterprise clinical strategy, physician engagement, quality transformation, governance, and operational excellence across complex, integrated health systems. Currently serving as Chief Medical Officer for Trinity Health Grand Rapids, providing executive leadership for clinical quality, patient safety, physician performance, graduate medical education, accreditation, medical staff governance, research oversight, and enterprise-wide transformation initiatives within one of the nation’s largest Catholic health systems. Recognized for partnering with executive leadership, governing boards, physicians, and multidisciplinary teams to improve organizational performance through measurable clinical, operational, and financial outcomes. Demonstrated success establishing regional governance structures, leading enterprise quality improvement initiatives, strengthening physician engagement, advancing value-based care, improving regulatory readiness, and delivering sustainable performance improvements across multi-hospital environments.',
      skills: [
        'Enterprise Clinical Strategy & Execution',
        'Chief Medical Officer Leadership',
        'Physician Enterprise Leadership',
        'Executive Clinical Governance',
        'Board & Executive Committee Relations',
        'Quality Improvement & Patient Safety',
        'Physician Engagement & Performance Management',
        'Medical Staff Governance & Credentialing',
        'Enterprise Clinical Transformation',
        'Value-Based Care & Population Health',
        'Regulatory Compliance & Accreditation',
        'Healthcare Operations & Financial Stewardship',
        'Graduate Medical Education Leadership',
        'Change Management & Organizational Transformation',
        'Cross-Functional Executive Collaboration',
        'Strategic Planning, Innovation & Health System Integration',
      ],
      experience: [
        {
          id: 'job1',
          title: 'Chief Medical Officer',
          company: 'Trinity Health',
          location: '',
          start: '05/2022',
          end: '',
          current: true,
          summary: 'Serve as the senior physician executive for Trinity Health Grand Rapids, a 385-bed tertiary referral hospital within one of the nation’s largest integrated healthcare systems. Provide executive leadership for enterprise clinical strategy, physician engagement, patient safety, quality improvement, medical staff governance, accreditation, graduate medical education, clinical research, physician performance, and organizational transformation while partnering closely with executive leadership, governing boards, and regional physician leaders.',
          bullets: [
            'Directed enterprise-wide quality, patient safety, and physician engagement initiatives that reduced Serious Safety Events by more than 68%, strengthened organizational reliability, and positioned the organization among Trinity Health’s highest-performing ministries for safety and quality performance.',
            'Designed and implemented a regional clinical governance framework spanning multiple hospitals across West Michigan, aligning physician leadership, nursing executives, operational leaders, and specialty councils to improve executive decision-making, clinical accountability, and system-wide quality outcomes.',
            'Led strategic clinical transformation initiatives that generated approximately $2 million in projected recurring savings through clinical stewardship, while simultaneously supporting physician-led redesign efforts projected to produce an additional $4 million in annual operational savings through regional anesthesia optimization and care delivery improvements.',
          ],
        },
      ],
      sectionOrder: ['summary', 'skills', 'experience', 'education', 'certifications', 'achievements'],
    };
  }

  if (id === 'sidebar-teal') {
    return {
      ...base,
      personal: personal({
        fullName: 'Charles Mendoza',
        email: 'charles.m@gmail.com',
        phone: '408.505.6481',
        location: '10, Johnson’s Boulevard, NYC, NY 110011',
        photo: '/photos/samples/charles-mendoza.jpg',
      }),
      summary: 'Around 10.5 years of Software development, management and architecture experience in Integration, SOA, Java EE, middleware and CRM technologies. Broad architectural experience cutting across technologies, platforms and ERP/CRM systems like Salesforce.com, SAP, Siebel. Extensively worked with core Java and C++ developing commercial products (adapters) for TIBCO. Extensive experience with J2EE technologies.',
      experience: [
        {
          id: 'job1',
          title: 'Lead Engineer/Architect',
          company: 'YAHOO! Inc',
          location: 'Sunnyvale, CA',
          start: 'June 2007',
          end: '',
          current: true,
          bullets: [
            'Single Point of Contact (SPOC) to Microsoft for AdCenter integration which was one of crucial projects having direct revenue impacts.',
            'Created a strong working relationship with Microsoft management in this role.',
            'Managed integration team for successful delivery.',
            'Came up with overall integration architecture for Microsoft integration based on SOA (Service Oriented Architecture) and design patterns.',
            'Exposed Web Service APIs to Microsoft which has volumes of up to a million per month.',
          ],
        },
        {
          id: 'job2',
          title: 'Engineering Manager/Integration Architect',
          company: 'MICROSOFT Inc',
          location: 'Austin, TX',
          start: 'July 2011',
          end: '',
          current: true,
          bullets: [
            'Came up with the overall integration architecture for all SFDC cloud integrations.',
            'Hired and managed a team of 10+ employees and contractors.',
            'Provided guidance to new Scrum team members for working in Agile/Scrum projects.',
            'Conduct design and code reviews.',
          ],
        },
      ],
      education: [
        { id: 'edu1', school: 'US University', degree: 'Bachelor of Engineering', field: 'Computer Science', start: '', end: 'July 2013', details: 'GPA: 4.0\nPassed with distinction.\nGPA: 7.8' },
        { id: 'edu2', school: 'Carnegie Mellon University CMU', degree: 'Master of Science (MS)', field: 'Software Management', start: '', end: 'August 2015', details: 'Graduation with honors cum laude\nGPA: 9.0' },
      ],
      skills: [
        'Operating Systems',
        'Linux, Sun Solaris, HP-UX, Windows',
        'Languages: C, C++, Java, XML, SQL, PL/SQL, Perl, Python, Code',
        'J2EE Technologies',
        'Servlets, JSP, JDBC, JMS',
        'Frameworks: Struts, Spring, Hibernate, JPA, Tiles, JSF, iText',
        'APIs',
        'Web Services (SOAP over HTTP)',
      ],
      achievements: [
        'Certifications, Trainings Undertaken: SOA & Middleware: 1.',
        '3 days Oracle BPEL/Fusion Training in Oracle office 2.',
        '2 days TIBCO ESB Workshop from TIBCO @Yahoo Inc., Santa Clara, CA 3.',
        '3 days Oracle SOA Workshop in 2011 from Oracle @Yahoo Inc., Santa Clara, CA 4.',
      ],
      sectionOrder: ['experience', 'education', 'achievements', 'summary', 'skills', 'certifications'],
    };
  }

  if (id === 'classic-center') {
    return {
      ...base,
      personal: personal({
        fullName: 'Jonathan Hall',
        email: 'j.halls@live.com',
        phone: 'H: 508-278-2542 | C: 781-669-5989',
        location: '123 Main Street, San Francisco, CA 94122',
      }),
      summary: 'Successful sales professional with 10+ years experience in large-scale food and retail environments. Implement cost control measures to ensure operations remain within company targets. Maximize bottom-line performance through P&L, merchandising, staff management, loss control and inventory management initiatives.',
      experience: [
        {
          id: 'job1',
          title: 'District Manager',
          company: 'Verizon Wireless',
          location: 'San Francisco, CA',
          start: '09/2009',
          end: '',
          current: true,
          bullets: [
            'Directed recruitment/training/staff development initiatives to maximize productivity and revenue potential through development of a sales team.',
            'Successfully increased employee retention by creating a positive work environment in 18 stores.',
            'Administered daily operations to ensure policies were adhered to and understood by sales staff.',
            'Cultivated strong business relationships with customers to drive business development.',
            'Planned and executed floor merchandising initiatives in collaboration with merchandise management.',
            'Ensure store is prepared for internal audits through analysis/preparation of quality assurance and Inventory statistics',
          ],
        },
        {
          id: 'job2',
          title: 'Operation Manager',
          company: 'Walgreen, Inc.',
          location: 'San Francisco, CA',
          start: '08/1997',
          end: '09/2009',
          current: false,
          bullets: [
            'Oversaw opening/closing operations for a $4 million annual revenue store in compliance with current company policies/procedures.',
            'Managed operational costs by spearheading inventory control and leading shipping department activities as well as setting wage targets.',
            'Administered financial processes including accounts payable/accounts receivable, managing an accounting office and updating customer service files.',
          ],
        },
      ],
      education: [{
        id: 'edu1',
        school: 'San Francisco State University | San Francisco, CA',
        degree: 'Master of Business Administration',
        field: 'Operations Management Speech and Communication, Sociology and Psychology',
        start: '',
        end: '2009',
        details: '',
      }],
      skills: [
        'Executive team leadership',
        'Inventory report generation',
        'Client/Vendor relations',
        'Market analysis',
        'Budgeting and financing',
        'Project management',
        'Team liaison',
        'Strong verbal communication',
      ],
      certifications: [{ id: 'c1', name: 'Certified Retail District Manager', issuer: 'Verizon Inc.', year: 'July 2009' }],
      sectionOrder: ['summary', 'experience', 'education', 'skills', 'certifications', 'achievements'],
    };
  }

  if (id === 'executive-rail') {
    return {
      ...base,
      personal: personal({
        fullName: 'Mark D. Dorsett',
        photo: '/photos/samples/mark-dorsett.jpg',
      }),
      summary: 'As a global executive, I build and lead high-performance organizations across multiple regions, driving strategic growth, professional services portfolio expansion, and global market penetration. I excel at integrating strategy, operations, and business development to deliver superior results in both start-up and mature enterprise environments. Skilled in P&L management, executive client relationship management, and team leadership, I empower teams, foster inclusive cultures, and guide organizations to scale enterprise software, SaaS, and change management solutions while strengthening client adoption and engagement worldwide.',
      experience: [
        {
          id: 'job1',
          title: 'Chief Global Officer',
          company: 'Prosci',
          location: 'Fort Collins, CO',
          start: '2013',
          end: '',
          current: true,
          bullets: [
            'Led the transformation of Prosci from a U.S.-focused training provider into a global outcome-based solutions organization, integrating intellectual property, SaaS platforms, advisory, consulting, and training services to deliver end-to-end change management solutions.',
            'Designed and executed a global market expansion strategy across multiple regions, implementing a hybrid direct and partner/channel go-to-market model to accelerate international growth.',
            'Directed strategic acquisitions, overseeing target selection, due diligence, contract negotiations, and post-merger integration to expand capabilities, strengthen market position, and support long-term global scalability.',
            'Built and cultivated executive-level client relationships and strategic partnerships with hyperscalers, SaaS providers, and channel ecosystems, significantly expanding enterprise adoption and market reach.',
            'Positioned the company as a global leader in organizational change management solutions, enhancing client trust, enterprise adoption, and long-term strategic impact.',
          ],
        },
        {
          id: 'job2',
          title: 'Vice President Professional Services',
          company: 'PTC',
          location: 'Dallas, TX',
          start: '2009',
          end: '2013',
          current: false,
          bullets: [
            'Led the global PLM Professional Services practice, driving revenue growth and improving profit margins through strategic operational and delivery improvements.',
          ],
        },
      ],
      skills: [
        'Services Strategy & Delivery',
        'Executive Client Management',
        'Change & Adoption Management',
        'Partner & Channel Programs',
        'Business Development & Sales',
        'SaaS & Cloud Solutions',
        'Digital Transformation',
        'AI Strategy & Implementation',
        'Enterprise Software',
        'Professional Services Management',
        'Consulting Portfolio Design',
        'Global Market Expansion',
        'Cross-Functional Leadership',
        'Organizational Transformation',
        'Operational Efficiency',
        'Service Delivery Methodologies',
        'Go-To-Market Strategy',
        'M&A Strategy & Integration',
        'Executive Stakeholder Engagement',
        'Knowledge Management',
        'Training & Capability Development',
      ],
      sectionOrder: ['summary', 'experience', 'skills', 'education', 'certifications', 'achievements'],
    };
  }

  if (id === 'professional-rail') {
    return {
      ...base,
      personal: personal({
        fullName: 'Allen Smith',
        email: 'example@example.com',
        phone: '555.555.5555',
        location: 'Seattle, WA 98144',
        photo: '/photos/samples/allen-smith.jpg',
      }),
      summary: 'Highly organized paralegal executes case flow management through advanced technical skills. Successful at sorting and categorizing high volumes of legal documents and data. Prioritizes tasks and remains productive while balancing multiple projects and stakeholders. Effective communicator talented in managing complex schedules, goal setting and office administration.',
      skills: [
        'Expertise in legal proceedings',
        'Project management',
        'Strong research skills',
        'Court filings',
        'MS Office',
        'Ambertio',
        'Attention to detail',
        'Conflict mediation',
      ],
      experience: [
        {
          id: 'job1',
          title: 'Paralegal',
          company: 'McIaw/Maglio Christopher & Toale',
          location: 'Seattle, WA',
          start: '11/2021',
          end: '',
          current: true,
          bullets: [
            'Participate in weekly client interviews, observe the questioning process and document information for ongoing cases.',
            'Use WestLaw and LexisNexis to examine secondary sources, statutory and case law and federal and state regulations.',
            'Manage data, produce well-researched and articulate legal briefs for pleadings and statements for 13 attorneys and organize exhibits for trial by preparing materials and supporting documentation.',
          ],
        },
        {
          id: 'job2',
          title: 'Legal Assistant',
          company: 'CGI Group Inc.',
          location: 'Seattle, WA',
          start: '09/2018',
          end: '10/2021',
          current: false,
          bullets: [
            'Provided administrative support and conducted research to assist 12 attorneys in complex cases and legal process preparation.',
            'Used computer databases, credit reports and tax and legal filings to locate persons and compile information for investigations.',
            'Drafted motions and other legal documents and liaised with eight company departments to facilitate responsive documents and document retention.',
          ],
        },
        {
          id: 'job3',
          title: 'Legal Secretary',
          company: 'Tyson & Mendes',
          location: 'Seattle, WA',
          start: '06/2016',
          end: '08/2018',
          current: false,
          bullets: [
            'Photocopied all correspondence, documents and other printed materials and mail and arrange for delivery of legal correspondence to clients, witnesses and court officials.',
            'Organized and maintained law libraries and documents from 100 case files.',
            'Handled an average of 40 telephone calls daily, meeting plans and conference organization requirements.',
          ],
        },
      ],
      education: [
        { id: 'edu1', school: 'University of Washington', degree: 'Certificate, Paralegal Studies', field: '', start: '06/2017', end: '', details: 'Seattle, WA' },
        { id: 'edu2', school: 'University of Washington', degree: 'Bachelor of Arts, Law, Society & Justice', field: '', start: '06/2016', end: '', details: 'Seattle, WA' },
      ],
      certifications: [
        { id: 'c1', name: 'PCE Core Registered Paralegal', issuer: 'National Federation of Paralegal Associations (NFPA)', year: '2021' },
        { id: 'c2', name: 'Professional Paralegal (PP) Credential', issuer: '', year: '2018' },
      ],
      achievements: [
        'Well versed in drafting briefs, legal memorandums, motions and correspondence.',
        'Collaborative team player comfortable working independently and accepting a high degree of unsupervised responsibility.',
        'Skilled writer, organizer and project manager with a solid background in legal research and witness statements.',
      ],
      sectionOrder: ['summary', 'achievements', 'experience', 'skills', 'education', 'certifications'],
    };
  }

  if (id === 'entry-classic') {
    return {
      ...base,
      personal: personal({
        fullName: 'Eileen Davis',
        email: 'example@example.com',
        phone: '555-555-5555',
        location: 'Grand Forks, ND 58201',
      }),
      summary: 'Responsible secretary possessing first-rate scheduling, telephone, and documentation abilities. A service-oriented individual with expertise in preparing and modifying documents, coordinating meetings and trips and preparing responses on behalf of the company. Committed to establishing stellar rapport with clients of diverse backgrounds.',
      experience: [
        {
          id: 'job1',
          title: 'Secretary',
          company: 'CeteraPro',
          location: 'Grand Forks, ND',
          start: '12/2018',
          end: '',
          current: true,
          bullets: [
            'Maintain office safety by screening visitors, updating logs and issuing temporary passes.',
            'Complete supply orders and maintaining appropriate levels of office supplies.',
            'Create over 30 agendas, meeting notes and other documents to enhance the collaborative process each quarter.',
          ],
        },
        {
          id: 'job2',
          title: 'Corporate Secretary’s Assistant',
          company: 'McDonald Hopkins',
          location: 'Thompson, ND',
          start: '11/2014',
          end: '12/2018',
          current: false,
          bullets: [
            'Aided board of directors during executive decision-making processes by generating staff reports to support corrective actions and improvements.',
            'Managed clerical staff of 123 employees and reorganized training procedures to increase productivity.',
            'Worked professionally to handle all client, vendor and public guest requirements.',
          ],
        },
        {
          id: 'job3',
          title: 'Secretary Intern',
          company: 'MZ Engineering',
          location: 'Emerado, ND',
          start: '09/2012',
          end: '11/2014',
          current: false,
          bullets: [
            'Requisitioned office supplies, assisting in payroll, performed recordkeeping and tracked the cards for all departments office employees.',
            'Received incoming packages and mail, dispersed parcels and shipped outgoing items for a team of 48 employees.',
            'Updated system to organize office documentation, maximizing efficiency and increasing productivity.',
          ],
        },
      ],
      skills: [
        'Filing experience',
        'Developing presentations',
        'Microsoft Office expertise',
        'Database management',
        'Govenda proficiency',
        'Writing and organizational skills',
        'Time-management',
        'Teamwork',
      ],
      education: [{
        id: 'edu1',
        school: 'University of North Dakota',
        degree: 'Bachelor of Science',
        field: 'Administrative Assistance And Secretarial Science',
        start: '',
        end: '',
        details: 'Grand Forks, ND',
      }],
      certifications: [
        { id: 'c1', name: 'Microsoft Word Certified', issuer: 'Microsoft Corporation', year: '2014' },
        { id: 'c2', name: 'Google Project Management', issuer: 'Google Career Certificates', year: '2013' },
      ],
      sectionOrder: ['summary', 'experience', 'skills', 'education', 'certifications', 'achievements'],
    };
  }

  return {
    ...base,
    personal: personal({
      fullName: 'Tammy Phillips',
      email: 'example@example.com',
      phone: '(555) 555-5555',
      location: 'Newark, NJ 07102',
    }),
    summary: 'Dedicated and results-driven brand ambassador manager with over 10 years of experience in creating memorable brand experiences and driving brand awareness. Proven track record of exceeding performance targets, building strong client relationships and delivering exceptional customer service. Adept at developing and implementing strategic marketing campaigns to maximize brand visibility and engagement.',
    experience: [
      {
        id: 'job1',
        title: 'Brand Ambassador Manager',
        company: 'Aspiriant LLC',
        location: 'New York, NY',
        start: '01/2021',
        end: '',
        current: true,
        bullets: [
          'Develop and execute marketing campaigns for various clients, resulting in a 20% increase in brand visibility and about 15% boost in sales each quarter.',
          'Conduct market research and analysis to identify trends and opportunities, leading to the creation of targeted promotional events that generate an approximate 25% increase in customer engagement.',
          'Collaborate with clients to set objectives, create key performance indicators (KPIs) and provide regular reports on campaign effectiveness.',
        ],
      },
      {
        id: 'job2',
        title: 'Senior Brand Ambassador',
        company: 'Dagne Dover',
        location: 'New York, NY',
        start: '06/2018',
        end: '12/2020',
        current: false,
        bullets: [
          'Spearheaded the execution of on-site and off-site promotional events, increasing brand reach by 30% and capturing valuable customer feedback.',
          'Acted as a brand spokesperson at trade shows and events, engaging with at least 100 customers daily, resulting in a 15% conversion rate.',
          'Met or exceeded individual KPIs, earning recognition as a top-performing senior brand ambassador consistently.',
        ],
      },
      {
        id: 'job3',
        title: 'Brand Ambassador',
        company: 'Goodwill Industries of Greater New York',
        location: 'New York, NY',
        start: '03/2013',
        end: '06/2018',
        current: false,
        bullets: [
          'Conducted product demonstrations at various retail locations, achieving an average sales increase of 25% during promotional events.',
          'Built and maintained positive relationships with key retail partners, ensuring prime shelf placement and product visibility.',
          'Gathered customer feedback and market insights, which led to product improvement recommendations and a 10% increase in customer satisfaction.',
        ],
      },
    ],
    skills: [
      'Brand promotion',
      'Event planning',
      'Customer engagement',
      'Marketing strategy',
      'Team management',
      'Data analysis',
      'Relationship-building',
      'Public speaking',
    ],
    education: [
      { id: 'edu1', school: 'CUNY City College', degree: 'Master of Professional Studies', field: 'Branding And Integrated Communication', start: '', end: '', details: 'New York, NY' },
      { id: 'edu2', school: 'Metropolitan College of New York', degree: 'BBA', field: 'Business Administration', start: '', end: '', details: 'New York, NY' },
    ],
    sectionOrder: ['summary', 'experience', 'skills', 'education', 'certifications', 'achievements'],
  };
}
