import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import './app.css';
import {
  EMAIL,
  ENQUIRY_PRESET_MAP,
  ENQUIRY_SERVICES,
  FOUNDER_NAME,
  FOUNDER_ROLE,
  LINKEDIN,
  MAILTO,
  WA_DISPLAY,
  WA_LINK,
  WHATSAPP_ENABLED,
} from './site';
import { enquiryFunctionUrl, supabaseAnonKey } from './lib/supabase';
import { leadershipTeam } from './team';
import { ExpandableDocument, ResumeDocument } from './ResumeDocument';
import {
  addonServices,
  findOffer,
  flutterwaveCheckoutUrl,
  resumePackages,
  type Offer,
} from './catalog';
import { createPendingOrder, findOrderRemote, listOrders, ORDER_STATUSES } from './orders';
import { sampleDocs } from './sample-docs';
import { downloadResumePdf } from './builder/exportResume';
import BuilderApp from './builder/BuilderApp';
import AdminPage from './AdminPage';
import { offers } from './catalog';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path fill="currentColor" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 14.16c-.24.68-1.4 1.3-1.94 1.34-.5.04-1.12.06-1.81-.11-.42-.11-.95-.31-1.64-.6-2.89-1.25-4.77-4.16-4.92-4.35-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.14.32-.28.49-.14.17-.3.38-.42.51-.14.14-.28.29-.12.56.16.28.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.61-.13.24.09 1.54.73 1.8.86.27.13.44.2.51.31.07.11.07.64-.17 1.32z" />
    </svg>
  );
}

function LeaderPortrait({ person }: { person: (typeof leadershipTeam)[number] }) {
  if (person.photo) {
    return (
      <div className="leader-portrait has-photo">
        <img src={person.photo} alt={person.name + ', ' + person.title} />
      </div>
    );
  }
  return (
    <div className="leader-portrait" role="img" aria-label={'Portrait placeholder for ' + person.name}>
      <span>{person.initials}</span>
      <small>Photograph placeholder</small>
    </div>
  );
}

function LeadershipSection() {
  return (
    <section className="section leadership-section">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Leadership</p>
          <h2>Our Leadership & Career Advisory Team</h2>
          <p className="lead">The founder photograph is shown below. Other portrait photographs will be added when each person supplies an approved image. Titles other than the founder’s are proposed and can be edited before publication.</p>
        </div>
        <div className="leadership-grid">
          {leadershipTeam.map(person => (
            <article className={person.founder ? 'leader-card founder-card' : 'leader-card'} key={person.id}>
              <LeaderPortrait person={person} />
              {person.founder && <p className="eyebrow">Founder</p>}
              <h3>{person.name}</h3>
              <p className="leader-title">{person.title}</p>
              <p>{person.bio}</p>
              {person.linkedin && (
                <a className="text-link" href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type Service = {
  slug: string;
  title: string;
  summary: string;
  lead: string;
  points: string[];
};

const services: Service[] = [
  {
    slug: 'resume-writing',
    title: 'Resume Writing',
    summary: 'A resume written from your experience and aimed at the roles you want next.',
    lead: 'We organize your work history, skills, and results into a document a hiring manager can read quickly. The content comes from you. We do not invent roles, degrees, or achievements.',
    points: [
      'A consultation to understand your experience and target role',
      'A structured resume written in clear, specific language',
      'Editing passes within the revision window we agree before work starts',
      'Final files delivered in Word and PDF',
    ],
  },
  {
    slug: 'cover-letter',
    title: 'Cover Letter Writing',
    summary: 'A letter that connects your background to one role or one kind of role.',
    lead: 'Bring the job posting when you have it. We write a letter that explains why your experience is relevant, using details you confirm.',
    points: [
      'A letter written for a specific role or career direction',
      'A tone matched to the industry you are approaching',
      'A version you can adapt for later applications',
    ],
  },
  {
    slug: 'linkedin',
    title: 'LinkedIn Profile Writing',
    summary: 'Headline, About, and experience copy you can paste into your own profile.',
    lead: 'We never need your LinkedIn password. You receive the wording, and you publish it yourself.',
    points: [
      'Headline options',
      'An About section draft',
      'Experience descriptions aligned with your resume',
    ],
  },
  {
    slug: 'interview-prep',
    title: 'Interview Preparation',
    summary: 'A working session to organize your examples before you interview.',
    lead: 'We help you choose stories from your real work, practice how to tell them, and prepare questions for the employer. The session length is confirmed before you book.',
    points: [
      'A scheduled preparation session',
      'Prompts based on the role you are pursuing',
      'Notes you can review afterward',
    ],
  },
  {
    slug: 'thank-you-letter',
    title: 'Thank You Letter',
    summary: 'A short follow-up note after an interview or introduction.',
    lead: 'A concise letter that refers to the conversation you actually had and restates your interest without overstating it.',
    points: [
      'A note tailored to the interview or meeting',
      'Language you can send by email',
      'A second pass if the agreed scope includes a revision',
    ],
  },
  {
    slug: 'professional-bio',
    title: 'Professional Bio',
    summary: 'A short or long biography for a profile, speaker introduction, or company page.',
    lead: 'Tell us where the bio will appear and who will read it. We match the length and tone to that use.',
    points: [
      'A biography in the length we agree',
      'A tone suited to the audience',
      'Edited final copy',
    ],
  },
  {
    slug: 'career-coaching',
    title: 'Career Coaching',
    summary: 'A focused conversation about your next step and how to describe it.',
    lead: 'Coaching is a working session, not a job placement service. We help you clarify direction, priorities, and the materials you need. Hiring decisions stay with employers.',
    points: [
      'A consultation about your target and constraints',
      'Practical next steps for your search',
      'Guidance on which documents are worth writing first',
    ],
  },
];

const testimonials = [
  {
    quote:
      'The process helped me look at my experience from a more strategic perspective. Instead of simply listing responsibilities, the résumé presented my leadership experience, business contributions and career progression in a much clearer way. The final document felt appropriate for the level of roles I am pursuing.',
    name: 'Michael R. Bennett',
    role: 'Senior Operations Executive',
  },
  {
    quote:
      'My LinkedIn profile needed a clearer professional direction. The revised headline, About section and experience descriptions created a more consistent picture of my skills and the work I want to pursue. I now have a much clearer foundation for professional networking.',
    name: 'Daniel K. Foster',
    role: 'LinkedIn profile client',
  },
  {
    quote:
      'I needed help presenting experience from a different industry in a way that made sense for my new career direction. The revised résumé brought forward transferable skills and relevant achievements while making the transition easier to understand.',
    name: 'Olivia M. Carter',
    role: 'Career transition client',
  },
  {
    quote:
      'The revised CV gave my academic experience a more organized presentation. My education, research activities, teaching experience and professional contributions were easier to navigate, which made the document more suitable for academic and research opportunities.',
    name: 'Dr. Samuel T. Williams',
    role: 'Academic and research professional',
  },
  {
    quote:
      'I appreciated the focus on relevance and clarity. The application documents connected my experience to the type of position I was pursuing without relying on exaggerated language. The result was professional, focused and easier to personalize for individual applications.',
    name: 'Natalie J. Brooks',
    role: 'Professional résumé client',
  },
];

const industries = [
  ['Technology', 'Software, cloud, and digital roles.'],
  ['Healthcare', 'Clinical leadership, operations, and administration.'],
  ['Education', 'Teaching, research, and campus roles.'],
  ['Finance', 'Accounting, analysis, and professional services.'],
  ['Operations', 'Project management and business operations.'],
  ['Non-profit', 'Program and development work.'],
];

const careerLevels = [
  ['Entry-level', 'Graduates and early professionals building a first serious resume.'],
  ['Professional', 'Specialists and individual contributors with an established work history.'],
  ['Management', 'Managers whose scope includes people, delivery, or operations.'],
  ['Director / Executive', 'Directors and senior leaders whose remit needs a precise narrative.'],
  ['VP / C-Suite', 'Vice presidents and C-suite leaders presenting enterprise-level work.'],
  ['Board', 'Board candidates presenting governance, oversight, and leadership service.'],
];

const faqs: [string, ReactNode][] = [
  [
    'Will a new résumé guarantee interviews or a job?',
    'No. Our work focuses on the clarity and presentation of your career materials. Hiring decisions, interviews, referrals and compensation are outside our control.',
  ],
  [
    'What should I prepare before we start?',
    'An existing résumé if you have one, the details of your experience, the role or direction you are targeting, and any job description you want us to use. We only ask for information needed for the service you choose.',
  ],
  [
    'How do I reach you?',
    <>Email <a href={MAILTO}>{EMAIL}</a> or WhatsApp <a href={WA_LINK} target="_blank" rel="noreferrer">{WA_DISPLAY}</a>. You can also use the enquiry form on this site. If a submission cannot be delivered, the form will say so and give you a direct email link.</>,
  ],
  [
    'Can I request changes after delivery?',
    'Revision allowances depend on the package we agree with you. Scope, price, and revision terms are confirmed before work begins.',
  ],
  [
    'Do you need my LinkedIn password or other logins?',
    'No. We write the copy and you publish it. Please do not send passwords, government ID numbers, or unrelated sensitive information.',
  ],
  [
    'Do you offer recruitment or job placement?',
    'No. Ascendant Career Services writes career documents and prepares you for conversations. We do not place candidates into jobs.',
  ],
];

const steps = [
  ['01', 'Choose a service', 'Tell us whether you need a resume, a letter, a LinkedIn profile, or a preparation session.'],
  ['02', 'Talk with us', 'Email us or send the enquiry form. We ask about your experience and the role you want.'],
  ['03', 'Agree the scope', 'You receive the price, turnaround, and revision terms before any work starts.'],
  ['04', 'Review the draft', 'We write from what you shared. You tell us what to adjust.'],
  ['05', 'Receive your files', 'Resume work is delivered in Word and PDF. Other services are delivered in the format we agreed.'],
];

function go(path: string) {
  window.location.hash = path ? '#/' + path : '#/';
}

function App() {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#\/?/, ''));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState('');
  const [faqOpen, setFaqOpen] = useState(0);

  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash.replace(/^#\/?/, ''));
      setMobileOpen(false);
      setOpenMenu('');
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const serviceSlug = route.startsWith('services/') ? route.split('/')[1] : '';
  const detail = services.find(item => item.slug === serviceSlug);
  const offerDetail = findOffer(serviceSlug);
  const preset = route.startsWith('get-started/') ? route.split('/')[1] : '';
  const checkoutSlug = route.startsWith('checkout/') ? route.split('/')[1] : '';
  const sampleSlug = route.startsWith('samples/') ? route.split('/')[1] : '';
  const checkoutOffer = findOffer(checkoutSlug);
  const sampleDoc = sampleDocs.find(item => item.slug === sampleSlug);

  const page = useMemo(() => {
    if (!route) return 'home';
    if (route.startsWith('builder')) return 'builder';
    if (route === 'services' || detail || offerDetail) return 'service';
    if (route === 'how-it-works') return 'how';
    if (route === 'why-us') return 'why';
    if (route === 'pricing') return 'pricing';
    if (route === 'samples' || sampleDoc) return 'samples';
    if (route === 'faq') return 'faq';
    if (route === 'about') return 'about';
    if (route === 'team') return 'team';
    if (route === 'contact') return 'contact';
    if (route === 'get-started' || route.startsWith('get-started/')) return 'start';
    if (route === 'checkout' || checkoutOffer) return 'checkout';
    if (route === 'orders') return 'orders';
    if (route === 'admin') return 'admin';
    if (route === 'privacy' || route === 'terms' || route === 'disclaimer') return 'policy';
    return 'missing';
  }, [route, detail, offerDetail, checkoutOffer, sampleDoc]);

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget).get('q') ?? '').trim().toLowerCase();
    const offerHit = offers.find(item =>
      (item.title + ' ' + item.summary + ' ' + item.audience).toLowerCase().includes(query)
    );
    if (offerHit) {
      go('services/' + offerHit.slug);
      return;
    }
    const hit = services.find(item =>
      (item.title + ' ' + item.summary).toLowerCase().includes(query)
    );
    go(hit ? 'services/' + hit.slug : 'services');
  }

  if (page === 'builder') return <BuilderApp route={route} />;

  return (
    <div className="site">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#/" aria-label="Ascendant home">
            <img src="/logo.png" alt="Ascendant" />
            <small>Professional resumes and career documents.</small>
          </a>
          <button
            className="menu-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen(open => !open)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
          <nav className={mobileOpen ? 'nav open' : 'nav'} aria-label="Main">
            <div className={openMenu === 'services' ? 'menu open' : 'menu'}>
              <button className="trigger" onClick={() => setOpenMenu(openMenu === 'services' ? '' : 'services')}>
                Our Services <ChevronDown size={14} />
              </button>
              <div className="menu-panel">
                {offers.map(service => (
                  <a key={service.slug} href={'#/services/' + service.slug}>{service.title}</a>
                ))}
              </div>
            </div>
            <a href="#/how-it-works">How it Works</a>
            <a href="#/why-us">Why Us</a>
            <a href="#/pricing">Pricing</a>
            <a href="#/builder">Resume Builder</a>
            <div className={openMenu === 'resources' ? 'menu open' : 'menu'}>
              <button className="trigger" onClick={() => setOpenMenu(openMenu === 'resources' ? '' : 'resources')}>
                Resources <ChevronDown size={14} />
              </button>
              <div className="menu-panel">
                <a href="#/samples">Sample Resumes</a>
                <a href="#/faq">FAQs</a>
                <a href="#/orders">Order status</a>
              </div>
            </div>
            <div className={openMenu === 'about' ? 'menu open' : 'menu'}>
              <button className="trigger" onClick={() => setOpenMenu(openMenu === 'about' ? '' : 'about')}>
                About Us <ChevronDown size={14} />
              </button>
              <div className="menu-panel">
                <a href="#/about">Our Story</a>
                <a href="#/team">Meet the Team</a>
              </div>
            </div>
            <a className="btn header-cta" href="#/get-started">Get Started</a>
            <a className="btn header-cta" href={MAILTO}>Contact Us</a>
            <form className="search" onSubmit={onSearch} role="search">
              <input name="q" aria-label="Search services" placeholder="Search…" />
              <button type="submit" aria-label="Search">⌕</button>
            </form>
          </nav>
        </div>
      </header>

      <div className="reach">
        <a href={MAILTO}>{EMAIL}</a>
      </div>

      {page === 'home' && (
        <>
          <section className="home-hero">
            <div className="home-hero-copy">
              <p className="eyebrow">Ascendant Career</p>
              <h1>Your Experience Deserves a Stronger Professional Story.</h1>
              <p className="hero-support">
                Professional resume writing, executive branding and strategic career solutions designed to help ambitious professionals communicate their value.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#/services">Explore Our Services</a>
                <a className="btn btn-light" href="#/builder">Build Your Resume</a>
              </div>
            </div>
            <div className="home-hero-photo">
              <img src="/photos/hero.jpg" alt="A senior professional seated in a modern office" />
            </div>
          </section>

          <section className="trust-band">
            <div className="wrap">
              <p className="eyebrow">Professional credibility</p>
              <div className="trust-grid">
                <article>
                  <strong>Written from your record</strong>
                  <span>Every document uses the experience, education, and results you provide.</span>
                </article>
                <article>
                  <strong>Scope before work</strong>
                  <span>Price, timing, and revisions are agreed before a project begins.</span>
                </article>
                <article>
                  <strong>Direct contact</strong>
                  <span>Reach the team by email at {EMAIL}. No ticket queue.</span>
                </article>
                <article>
                  <strong>Editable delivery</strong>
                  <span>Finished resumes are provided in Word and PDF.</span>
                </article>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="wrap">
              <div className="section-head">
                <p className="eyebrow">Services overview</p>
                <h2>Six resume packages, priced in USD.</h2>
              </div>
              <div className="service-overview">
                {resumePackages.map(service => (
                  <a className="service-tile" href={'#/services/' + service.slug} key={service.slug}>
                    <h3>{service.title}</h3>
                    <p className="price-tag">{service.priceLabel}</p>
                    <p>{service.summary}</p>
                  </a>
                ))}
              </div>
              <h3 className="addon-heading">Additional services</h3>
              <div className="service-overview">
                {addonServices.map(service => (
                  <a className="service-tile" href={'#/services/' + service.slug} key={service.slug}>
                    <h3>{service.title}</h3>
                    <p className="price-tag">{service.priceLabel}</p>
                    <p>{service.summary}</p>
                  </a>
                ))}
              </div>
              <a className="text-link" href="#/pricing">View all pricing</a>
            </div>
          </section>

          <section className="section alt">
            <div className="wrap split">
              <img src="/photos/executive.jpg" alt="An executive standing in a professional office" />
              <div>
                <p className="eyebrow">Career-level categories</p>
                <h2>Documents matched to the level of the next role.</h2>
                <p className="lead">We write for people whose experience deserves a clearer presentation. These are career levels, not a list of employers or partnerships.</p>
                <div className="serve-list">
                  {careerLevels.map(item => (
                    <article key={item[0]}><h3>{item[0]}</h3><p>{item[1]}</p></article>
                  ))}
                </div>
              </div>
            </div>
            <div className="wrap industry-block">
              <img className="section-photo" src="/photos/office.jpg" alt="Professionals talking in a modern office lounge" />
              <div className="section-head">
                <p className="eyebrow">Industries</p>
                <h2>Career documents for the fields people actually work in.</h2>
                <p className="lead">These are general sectors, not a list of employers or partnerships.</p>
              </div>
              <div className="industry-grid">
                {industries.map(item => (
                  <article className="industry-card" key={item[0]}>
                    <h3>{item[0]}</h3>
                    <p>{item[1]}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section">
            <div className="wrap split reverse">
              <div>
                <p className="eyebrow">Why Choose Ascendant Career</p>
                <h2>A consultancy standard for how your story is told.</h2>
                <ul className="why-list">
                  <li>Documents are written from information you provide. We do not invent employers, titles, degrees, or results.</li>
                  <li>You approve the price and revision terms before work starts.</li>
                  <li>Resume, cover letter, LinkedIn, biography, and interview preparation can be planned together.</li>
                  <li>Nothing on this site promises interviews, offers, or a salary.</li>
                </ul>
                <a className="btn" href="#/why-us">Why clients choose us</a>
              </div>
              <img src="/photos/boardroom.jpg" alt="A senior leadership meeting in a modern boardroom" />
            </div>
          </section>

          <section className="section alt">
            <div className="wrap">
              <div className="section-head">
                <p className="eyebrow">Our working process</p>
                <h2>A clear sequence from first conversation to final file.</h2>
              </div>
              <img className="section-photo" src="/photos/consult.jpg" alt="A career consultation reviewing documents at a conference table" />
              <div className="process-row">
                {steps.map(step => (
                  <article key={step[0]}>
                    <span>{step[0]}</span>
                    <h3>{step[1]}</h3>
                    <p>{step[2]}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section">
            <div className="wrap split">
              <img src="/photos/resume.jpg" alt="A professional reviewing a resume during a career consultation" />
              <div>
                <p className="eyebrow">Resume portfolio</p>
                <h2>See the structure before you begin.</h2>
                <p className="lead">Illustrative resume samples show the document layouts we use, plus a biography and cover letter. They use fictional names and are not client files.</p>
                <a className="btn" href="#/samples">View sample documents</a>
              </div>
            </div>
            <div className="wrap sample-grid home-samples">
              {sampleDocs.slice(0, 4).map(doc => (
                <article key={doc.slug}>
                  <SamplePreview doc={doc} />
                  <p><a className="text-link" href={'#/samples/' + doc.slug}>Open full sample</a></p>
                </article>
              ))}
            </div>
          </section>

          <LeadershipSection />

          <section className="section alt">
            <div className="wrap">
              <div className="section-head">
                <p className="eyebrow">Testimonials</p>
                <h2>What clients have shared</h2>
              </div>
              <div className="quote-grid">
                {testimonials.map(item => (
                  <blockquote className="quote" key={item.name}>
                    <p>“{item.quote}”</p>
                    <footer>{item.name}<span>{item.role}</span></footer>
                  </blockquote>
                ))}
              </div>
              <p className="disclaimer">
                Testimonials are published as supplied by Ascendant Career Services. Individual experiences vary; these comments do not guarantee interviews, job offers, salary increases or any specific employment outcome.
              </p>
            </div>
          </section>

          <section className="section">
            <div className="wrap">
              <div className="section-head">
                <p className="eyebrow">Career resources</p>
                <h2>Practical places to start.</h2>
              </div>
              <div className="resource-row">
                <a href="#/samples"><h3>Sample resumes</h3><p>Illustrative resume layouts, plus a biography and cover letter.</p></a>
                <a href="#/faq"><h3>Frequently asked questions</h3><p>What to prepare, how revisions work, and what we do not promise.</p></a>
                <a href="#/how-it-works"><h3>How a project runs</h3><p>The sequence from the first conversation to the final files.</p></a>
              </div>
            </div>
          </section>

          <section className="section alt">
            <div className="wrap home-faq">
              <div>
                <p className="eyebrow">FAQs</p>
                <h2>Questions, answered.</h2>
                <p>If you still need a person, email <a href={MAILTO}>{EMAIL}</a>.</p>
                <a className="btn" href={MAILTO}>Contact Us</a>
              </div>
              <FaqList faqOpen={faqOpen} setFaqOpen={setFaqOpen} />
            </div>
          </section>

          <section className="final-cta">
            <div className="wrap final-cta-inner">
              <div>
                <p className="eyebrow">Contact</p>
                <h2>Start with a stronger professional story.</h2>
                <p>Email <a href={MAILTO}>{EMAIL}</a>. Founder LinkedIn: <a href={LINKEDIN} target="_blank" rel="noreferrer">{FOUNDER_NAME}</a>.</p>
              </div>
              <div className="hero-actions">
                <a className="btn" href="#/builder">Build Your Resume</a>
                <a className="btn btn-light" href={MAILTO}>Contact Us</a>
              </div>
            </div>
          </section>
        </>
      )}

      {page === 'service' && !detail && !offerDetail && (
        <Inner title="Our Services" kicker="What we write">
          <PackageGrid items={resumePackages} />
          <h2 className="addon-heading">Additional services</h2>
          <PackageGrid items={addonServices} />
        </Inner>
      )}

      {page === 'service' && offerDetail && (
        <Inner title={offerDetail.title} kicker="Service">
          <div className="service-detail">
            <p className="price-tag">{offerDetail.priceLabel} USD</p>
            <p className="lead">{offerDetail.summary}</p>
            <h2>Who this service is for</h2>
            <p>{offerDetail.audience}</p>
            <h2>What is included</h2>
            <ul>{offerDetail.included.map(item => <li key={item}>{item}</li>)}</ul>
            <h2>Deliverables</h2>
            <ul>{offerDetail.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
            <p>{offerDetail.revisions}</p>
            <p>{offerDetail.turnaround}</p>
            <div className="hero-actions">
              <a className="btn" href={'#/checkout/' + offerDetail.slug}>Purchase {offerDetail.priceLabel}</a>
              <a className="btn btn-light" href={'#/get-started/' + offerDetail.slug}>Send an enquiry</a>
            </div>
            <h2 className="addon-heading">FAQs</h2>
            {offerDetail.faqs.map(faq => (
              <article className="faq-item" key={faq.q}>
                <p><strong>{faq.q}</strong></p>
                <p>{faq.a}</p>
              </article>
            ))}
            <h2 className="addon-heading">Ask a question about this service</h2>
            <EnquiryForm preset={offerDetail.slug} />
          </div>
        </Inner>
      )}

      {page === 'service' && detail && !offerDetail && (
        <Inner title={detail.title} kicker="Our Services">
          <div className="contact-layout">
            <article className="info-card">
              <p className="lead">{detail.lead}</p>
              <ul>
                {detail.points.map(point => <li key={point}>{point}</li>)}
              </ul>
              <a className="btn" href={'#/get-started/' + detail.slug}>Get Started</a>
            </article>
            <SamplePreview doc={sampleDocs[1]} />
          </div>
        </Inner>
      )}

      {page === 'how' && (
        <Inner title="A clear sequence, from first call to final file." kicker="How it Works">
          <div className="steps">
            {steps.map(step => (
              <article className="step" key={step[0]}>
                <b>{step[0]}</b>
                <div>
                  <h3>{step[1]}</h3>
                  <p>{step[2]}</p>
                </div>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 22 }}><a className="btn" href="#/get-started">Get Started</a></p>
        </Inner>
      )}

      {page === 'why' && (
        <Inner title="Why people call Ascendant." kicker="Why Us">
          <div className="info-grid">
            <article className="info-card">
              <h3>Written from your record</h3>
              <p>Every line has to come from experience, education, or results you can stand behind. We reshape the wording. We do not manufacture a career.</p>
            </article>
            <article className="info-card">
              <h3>Terms before work</h3>
              <p>You see the launch price for each package before checkout. Turnaround is confirmed after you submit your information.</p>
            </article>
            <article className="info-card">
              <h3>A person answers</h3>
              <p>Email <a href={MAILTO}>{EMAIL}</a>.</p>
            </article>
            <article className="info-card">
              <h3>No job promise</h3>
              <p>A stronger document can make your experience easier to see. It cannot guarantee an interview, an offer, or a salary.</p>
            </article>
          </div>
        </Inner>
      )}

      {page === 'pricing' && (
        <Inner title="Choose the resume that matches your experience." kicker="Pricing">
          <PackageGrid items={resumePackages} />
          <h2 className="addon-heading">Additional services</h2>
          <PackageGrid items={addonServices} />
          <p className="price-note">
            Turnaround is confirmed after you submit your information. Revision terms are confirmed before work begins. A checkout click does not mark an order as paid.
          </p>
        </Inner>
      )}

      {page === 'samples' && !sampleDoc && (
        <Inner title="Illustrative documents, labeled as samples." kicker="Resume portfolio">
          <div className="sample-grid">
            {sampleDocs.map(doc => (
              <article key={doc.slug}>
                <SamplePreview doc={doc} />
                <h3 style={{ color: '#222' }}>{doc.title}</h3>
                <p>Fictional demonstration identity. Not a client document.</p>
                <p><a className="text-link" href={'#/samples/' + doc.slug}>View sample</a></p>
              </article>
            ))}
          </div>
          <p className="disclaimer">
            These are illustrative samples with fictional identities. They are not genuine client documents and not a promise of interviews, hiring, or employment.
          </p>
        </Inner>
      )}

      {page === 'samples' && sampleDoc && (
        <Inner title={sampleDoc.title} kicker="Illustrative sample">
          <p className="disclaimer">This is a fictional demonstration document, labeled as an illustrative sample.</p>
          <SamplePreview doc={sampleDoc} />
          <p style={{ marginTop: 18 }}>
            {sampleDoc.kind === 'resume' && sampleDoc.resume && sampleDoc.templateId ? (
              <button className="btn" type="button" onClick={() => downloadResumePdf(sampleDoc.title, sampleDoc.resume!, sampleDoc.templateId!)}>Download PDF</button>
            ) : (
              <a className="btn" href={sampleDoc.pdf} download>Download PDF</a>
            )}
            {' '}
            <a className="text-link" href="#/samples">Back to portfolio</a>
          </p>
        </Inner>
      )}

      {page === 'checkout' && (
        <Inner title={checkoutOffer ? checkoutOffer.title : 'Choose a package first.'} kicker="Checkout">
          {checkoutOffer ? <CheckoutPanel offer={checkoutOffer} /> : (
            <p><a className="btn" href="#/pricing">View pricing</a></p>
          )}
        </Inner>
      )}

      {page === 'orders' && (
        <Inner title="Track an order." kicker="Order status">
          <OrderTracker />
        </Inner>
      )}

      {page === 'admin' && (
        <Inner title="Manage orders." kicker="Admin">
          <AdminPage />
        </Inner>
      )}

      {page === 'faq' && (
        <Inner title="Frequently asked questions" kicker="Resources">
          <FaqList faqOpen={faqOpen} setFaqOpen={setFaqOpen} />
        </Inner>
      )}

      {page === 'about' && (
        <Inner title="Career documents, written with care." kicker="About Us">
          <div className="prose">
            <p>
              Ascendant Career Services helps people present work they have already done. We write resumes, cover letters, LinkedIn profiles, thank-you notes, professional bios, and interview preparation from the information you share.
            </p>
            <p>
              We are not a recruitment agency. We do not submit applications for you, and we do not promise that an employer will call.
            </p>
            <p>
              The fastest way to reach us is an email to <a href={MAILTO}>{EMAIL}</a>.
            </p>
            <p><a className="btn" href="#/team">Meet the team</a></p>
            <a className="btn" href={MAILTO}>Contact Us</a>
          </div>
        </Inner>
      )}

      {page === 'team' && (
        <Inner title="Our Leadership & Career Advisory Team" kicker="Meet the Team">
          <p className="lead">The founder photograph is shown below. Other portrait photographs will be added when each person supplies an approved image. Proposed titles can be edited in the team listing before publication.</p>
          <div className="leadership-grid">
            {leadershipTeam.map(person => (
              <article className={person.founder ? 'leader-card founder-card' : 'leader-card'} key={person.id}>
                <LeaderPortrait person={person} />
                {person.founder && <p className="eyebrow">Founder</p>}
                <h3>{person.name}</h3>
                <p className="leader-title">{person.title}</p>
                <p>{person.bio}</p>
                {person.linkedin && (
                  <a className="text-link" href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a>
                )}
              </article>
            ))}
          </div>
          <p className="disclaimer">
            Questions for the team can go to <a href={MAILTO}>{EMAIL}</a>.
          </p>
        </Inner>
      )}

      {page === 'contact' && (
        <Inner title="Email us or send a note." kicker="Contact Us">
          <div className="contact-layout">
            <div className="contact-card">
              <h3>Email</h3>
              <a className="big" href={MAILTO}>{EMAIL}</a>
              <h3 style={{ marginTop: 22 }}>Founder</h3>
              <p>{FOUNDER_NAME}, {FOUNDER_ROLE}</p>
              <a href={LINKEDIN} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
              {WHATSAPP_ENABLED && (
                <>
                  <h3 style={{ marginTop: 22 }}>WhatsApp</h3>
                  <a className="big" href={WA_LINK} target="_blank" rel="noreferrer">{WA_DISPLAY}</a>
                </>
              )}
              <p>Use the form if you would rather start with a few details. It is set up to email {EMAIL}. If delivery fails, you can write to that address directly.</p>
            </div>
            <EnquiryForm preset="" />
          </div>
        </Inner>
      )}

      {page === 'start' && (
        <Inner title="Tell us what you need written." kicker="Get Started">
          <div className="form-layout">
            <div className="contact-card">
              <h3>Prefer to write first?</h3>
              <h3>Email</h3>
              <a className="big" href={MAILTO}>{EMAIL}</a>
              {WHATSAPP_ENABLED && (
                <>
                  <h3>WhatsApp</h3>
                  <a className="big" href={WA_LINK} target="_blank" rel="noreferrer">{WA_DISPLAY}</a>
                </>
              )}
              <p>The form is set up to email {EMAIL}. This page does not store the form on our server. If a submission cannot be delivered, the form will say so.</p>
            </div>
            <EnquiryForm preset={preset} />
          </div>
        </Inner>
      )}

      {page === 'policy' && <Policy route={route} />}

      {page === 'missing' && (
        <Inner title="That page is not on this site." kicker="Ascendant">
          <a className="btn" href="#/">Back to the homepage</a>
        </Inner>
      )}

      <footer className="site-footer">
        <div className="wrap foot-grid">
          <div>
            <a className="foot-brand" href="#/"><img src="/logo.png" alt="Ascendant" /></a>
            <p>Resumes, cover letters, LinkedIn profiles, and interview preparation written from your experience.</p>
            <p><a href={MAILTO}>{EMAIL}</a></p>
            {WHATSAPP_ENABLED && (
              <p><a href={WA_LINK} target="_blank" rel="noreferrer">WhatsApp {WA_DISPLAY}</a></p>
            )}
            <p><a href={LINKEDIN} target="_blank" rel="noreferrer">Founder on LinkedIn</a></p>
          </div>
          <div>
            <h3>Our Services</h3>
            <ul>
              {offers.map(service => (
                <li key={service.slug}><a href={'#/services/' + service.slug}>{service.title}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Resources</h3>
            <ul>
              <li><a href="#/samples">Sample Resumes</a></li>
              <li><a href="#/faq">FAQs</a></li>
              <li><a href="#/how-it-works">How it Works</a></li>
              <li><a href="#/pricing">Pricing</a></li>
              <li><a href="#/orders">Order status</a></li>
              <li><a href="#/builder">Resume Builder</a></li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><a href="#/about">Our Story</a></li>
              <li><a href="#/team">Meet the Team</a></li>
              <li><a href="#/why-us">Why Us</a></li>
              <li><a href={MAILTO}>Contact Us</a></li>
              <li><a href="#/terms">Terms</a></li>
              <li><a href="#/privacy">Privacy</a></li>
            </ul>
          </div>
        </div>
        <div className="wrap legal">
          <span>© {new Date().getFullYear()} Ascendant Career Services</span>
          <nav>
            <a href="#/privacy">Privacy</a>
            <a href="#/terms">Terms</a>
            <a href="#/disclaimer">Disclaimer</a>
          </nav>
        </div>
      </footer>

      {WHATSAPP_ENABLED && (
        <a className="wa-float" href={WA_LINK} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
          <WhatsAppIcon />
        </a>
      )}
    </div>
  );
}

function PackageGrid({ items }: { items: Offer[] }) {
  return (
    <div className="packages">
      {items.map(item => (
        <article className="package" key={item.slug}>
          <h2>{item.title}</h2>
          <p className="price-tag">{item.priceLabel}</p>
          <p className="who">{item.audience}</p>
          <ul>
            {item.deliverables.map(point => <li key={point}>{point}</li>)}
            <li>{item.revisions}</li>
            <li>{item.turnaround}</li>
          </ul>
          <a className="text-link" href={'#/services/' + item.slug}>View service details</a>
          <a className="btn" href={'#/checkout/' + item.slug}>Purchase {item.priceLabel}</a>
        </article>
      ))}
    </div>
  );
}

function SamplePreview({ doc }: { doc: typeof sampleDocs[number] }) {
  if (doc.kind === 'resume' && doc.resume && doc.templateId) {
    return (
      <ExpandableDocument label={doc.title}>
        <ResumeDocument data={doc.resume} templateId={doc.templateId} sample />
      </ExpandableDocument>
    );
  }
  return (
    <article className={doc.kind === 'letter' ? 'letter-doc' : 'bio-doc'} aria-label={'Illustrative sample: ' + doc.title}>
      <p className="sample-flag">Illustrative sample · fictional identity</p>
      <div className="doc-name">{doc.name}</div>
      <div className="doc-role">{doc.headline}</div>
      <div className="doc-meta">{doc.contact}</div>
      {doc.sections.map(section => (
        <div key={section.heading}>
          <h3>{section.heading}</h3>
          {section.lines.map(line => (
            <p key={line}>{line}</p>
          ))}
        </div>
      ))}
    </article>
  );
}

function CheckoutPanel({ offer }: { offer: Offer }) {
  const [orderRef, setOrderRef] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  function startCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (offer.amount == null) return;
    const order = createPendingOrder({
      slug: offer.slug,
      title: offer.title,
      priceLabel: offer.priceLabel,
      amount: offer.fromPrice ? null : offer.amount,
      customerName: name.trim(),
      customerEmail: email.trim(),
    });
    setOrderRef(order.reference);
    window.location.assign(flutterwaveCheckoutUrl(offer.amount));
  }

  return (
    <form className="checkout-panel enquiry-form" onSubmit={startCheckout}>
      <p className="price-tag">{offer.priceLabel} USD</p>
      <p>{offer.summary}</p>
      <p><strong>Who it is for.</strong> {offer.audience}</p>
      <ul>
        {offer.deliverables.map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>{offer.revisions}</p>
      <p>{offer.turnaround}</p>
      {offer.fromPrice && (
        <p>The board package starts at $899. The exact amount is confirmed after we review your brief. The payment link will open at $899 unless a different confirmed amount is agreed first.</p>
      )}
      <p>The existing Flutterwave link accepts a set amount. This checkout opens that link with the package price in USD. Clicking Pay does not mark the order as paid. Status stays Pending payment until the payment is verified.</p>
      <label>Full name
        <input value={name} onChange={event => setName(event.target.value)} required autoComplete="name" />
      </label>
      <label>Email
        <input type="email" value={email} onChange={event => setEmail(event.target.value)} required autoComplete="email" />
      </label>
      <button className="btn" type="submit">Continue to payment</button>
      {orderRef && offer.amount != null && (
        <p className="price-note">
          Order {orderRef} is saved as Pending payment. <a href="#/orders">Track this order</a>.
          {' '}
          <a href={flutterwaveCheckoutUrl(offer.amount)}>Open the Flutterwave payment page</a>.
        </p>
      )}
    </form>
  );
}

function OrderTracker() {
  const [reference, setReference] = useState('');
  const [message, setMessage] = useState('');
  const [current, setCurrent] = useState<ReturnType<typeof listOrders>[number] | null>(() => listOrders()[0] ?? null);

  function lookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void findOrderRemote(reference).then(found => {
      if (!found) {
        setCurrent(null);
        setMessage('No order with that reference was found.');
        return;
      }
      setCurrent(found);
      setMessage('');
    });
  }

  return (
    <div className="order-tracker">
      <p>Orders stay at Pending payment until payment is verified. Clicking the Flutterwave link does not change that status.</p>
      <ol className="status-list">
        {ORDER_STATUSES.map(status => <li key={status}>{status}</li>)}
      </ol>
      <form className="enquiry-form" onSubmit={lookup}>
        <label>Order reference
          <input value={reference} onChange={event => setReference(event.target.value)} placeholder="ASC-20261225-AB12" />
        </label>
        <button className="btn" type="submit">Look up order</button>
      </form>
      {message && <p className="form-error" role="alert">{message}</p>}
      {current && (
        <article className="info-card">
          <h3>{current.reference}</h3>
          <p>{current.title} · {current.priceLabel}</p>
          <p><strong>Status:</strong> {current.status}</p>
        </article>
      )}
    </div>
  );
}

function FaqList({ faqOpen, setFaqOpen }: { faqOpen: number; setFaqOpen: (value: number) => void }) {
  return (
    <div>
      {faqs.map((faq, index) => (
        <article className="faq-item" key={faq[0]}>
          <button aria-expanded={faqOpen === index} onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}>
            <span>{faq[0]}</span>
            <span>{faqOpen === index ? '−' : '+'}</span>
          </button>
          {faqOpen === index && <p>{faq[1]}</p>}
        </article>
      ))}
    </div>
  );
}

function Inner({ kicker, title, children }: { kicker: string; title: string; children: ReactNode }) {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p>{kicker}</p>
          <h1>{title}</h1>
        </div>
      </div>
      <section className="section">
        <div className="wrap">{children}</div>
      </section>
    </>
  );
}

function EnquiryForm({ preset }: { preset: string }) {
  const initial = ENQUIRY_PRESET_MAP[preset] ?? '';
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [mailtoFallback, setMailtoFallback] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const service = String(data.get('service') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const consent = data.get('privacy') === 'on';
    const fallback = MAILTO + '?subject=' + encodeURIComponent('Ascendant Career enquiry: ' + service) +
      '&body=' + encodeURIComponent(['Name: ' + name, 'Email: ' + email, 'Phone: ' + phone, 'Service: ' + service, '', message].join('\n'));
    setMailtoFallback(fallback);

    if (name.length < 2) {
      setError('Enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (!ENQUIRY_SERVICES.includes(service as typeof ENQUIRY_SERVICES[number])) {
      setError('Choose a service from the list.');
      return;
    }
    if (message.length < 10) {
      setError('Tell us a little more about what you need.');
      return;
    }
    if (!consent) {
      setError('Please confirm the privacy statement before sending.');
      return;
    }

    setSending(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(enquiryFunctionUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + supabaseAnonKey,
          apikey: supabaseAnonKey,
        },
        signal: controller.signal,
        body: JSON.stringify({
          name,
          email,
          phone,
          service,
          message,
          consent,
          company: String(data.get('company') ?? ''),
        }),
      });
      const payload = await response.json().catch(() => null) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !payload?.ok) {
        setError((payload?.error || 'The enquiry could not be delivered.') + ' You can email ' + EMAIL + ' directly.');
        return;
      }
      setSent(true);
      form.reset();
    } catch {
      setError('The enquiry could not be delivered automatically. You can email ' + EMAIL + ' directly.');
    } finally {
      window.clearTimeout(timeout);
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="form-card success">
        <h2>Your enquiry was sent.</h2>
        <p>The form delivered your message to {EMAIL}. We will reply by email.</p>
        <p>If you do not hear back, write to <a href={MAILTO}>{EMAIL}</a>.</p>
      </div>
    );
  }

  return (
    <form className="form-card enquiry-form" onSubmit={onSubmit} noValidate>
      <h2 style={{ color: '#222', marginBottom: 0 }}>Request a service enquiry</h2>
      <div className="field-row">
        <label>Full Name
          <input name="name" required autoComplete="name" maxLength={120} />
        </label>
        <label>Email Address
          <input name="email" type="email" required autoComplete="email" maxLength={254} />
        </label>
      </div>
      <div className="field-row">
        <label>Phone Number
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </label>
        <label>Service Required
          <select name="service" required defaultValue={initial}>
            <option value="">Select a service</option>
            {ENQUIRY_SERVICES.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <label>What Should We Know?
        <textarea name="message" required rows={5} maxLength={2000} />
      </label>
      <label className="hp" aria-hidden="true">Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="check">
        <input type="checkbox" name="privacy" required />
        <span>I understand that this form sends my enquiry to <a href={MAILTO}>{EMAIL}</a>. I will not include passwords or government identification numbers.</span>
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      {error && mailtoFallback && <p><a href={mailtoFallback}>Open an email to {EMAIL}</a></p>}
      <button className="btn" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send enquiry'}</button>
    </form>
  );
}

function Policy({ route }: { route: string }) {
  if (route === 'privacy') {
    return (
      <Inner title="Privacy notice" kicker="Company">
        <div className="prose">
          <p>When you submit the enquiry form, the name, email, phone, service, and message you typed are sent through our email service so they can be delivered to <a href={MAILTO}>{EMAIL}</a>. If that delivery fails, the form tells you and offers a direct email link.</p>
          <p>Email sent to <a href={MAILTO}>{EMAIL}</a> is read by the Ascendant team.</p>
          <p>Please do not send passwords, government identification numbers, or other information we do not need in order to write a career document.</p>
        </div>
      </Inner>
    );
  }
  if (route === 'terms') {
    return (
      <Inner title="Terms of service" kicker="Company">
        <div className="prose">
          <p>Work begins only after we confirm the service, the price, the turnaround, and the revision terms with you. Submitting the form or sending an email is an enquiry, not a paid order.</p>
          <p>You agree that the experience, dates, titles, and results you give us are accurate. We will not add credentials or achievements you did not provide.</p>
          <p>Checkout opens the Flutterwave payment link with the selected package amount. Clicking that link does not confirm payment. An order stays pending until payment is verified.</p>
        </div>
      </Inner>
    );
  }
  return (
    <Inner title="Service disclaimer" kicker="Company">
      <div className="prose">
        <h2>No employment guarantee</h2>
        <p>Buying a resume, letter, profile, bio, or coaching session does not guarantee interviews, job offers, recruiter replies, or any salary. Employers make those decisions.</p>
        <h2>What we are</h2>
        <p>Ascendant Career Services is a writing and preparation service. It is not a recruitment agency and it does not place candidates into jobs.</p>
      </div>
    </Inner>
  );
}

export default App;
