import { useState, type ReactNode } from 'react';
import { resolveTemplateId } from './builder/templates';
import type { ResumeData } from './builder/types';
import './resume-document.css';

function dates(start: string, end: string, current?: boolean) {
  return [start, current ? 'Current' : end].filter(Boolean).join(' – ');
}

function contactItems(data: ResumeData) {
  return [
    data.personal.location,
    data.personal.phone,
    data.personal.email,
    data.personal.linkedin,
    data.personal.website,
  ].filter(Boolean);
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]?.toUpperCase() ?? '').join('') || 'YN';
}

function filled(values: string[]) {
  return values.filter(Boolean);
}

function splitTwo(values: string[]) {
  const items = filled(values);
  const mid = Math.ceil(items.length / 2);
  return [items.slice(0, mid), items.slice(mid)] as const;
}

function Photo({ data, className }: { data: ResumeData; className?: string }) {
  if (data.personal.photo) {
    return <img className={className} src={data.personal.photo} alt="" />;
  }
  return <div className={(className ?? '') + ' resume-photo-fallback'} aria-hidden="true">{initials(data.personal.fullName)}</div>;
}

export function ResumeDocument({
  data,
  templateId,
  sample = false,
}: {
  data: ResumeData;
  templateId: string;
  sample?: boolean;
}) {
  const layout = resolveTemplateId(templateId);

  return (
    <div className="resume-doc-wrap">
      {sample && <p className="resume-sample-flag">Illustrative sample · fictional identity · not a client document</p>}
    <article className={'resume-doc layout-' + layout} aria-label={sample ? 'Illustrative fictional resume sample' : 'Resume preview'}>
      {layout === 'executive-banner' && <ExecutiveBanner data={data} />}
      {layout === 'sidebar-teal' && <SidebarTeal data={data} />}
      {layout === 'classic-center' && <ClassicCenter data={data} />}
      {layout === 'executive-rail' && <RailLayout data={data} variant="executive" />}
      {layout === 'professional-rail' && <RailLayout data={data} variant="professional" />}
      {layout === 'entry-classic' && <EntryClassic data={data} />}
      {layout === 'professional-banner' && <ProfessionalBanner data={data} />}
    </article>
    </div>
  );
}

function ExecutiveBanner({ data }: { data: ResumeData }) {
  const [left, right] = splitTwo(data.skills);
  return (
    <>
      <header className="banner-header">
        <h1>{data.personal.fullName || 'Your name'}</h1>
        <p>{[data.personal.location, data.personal.phone, data.personal.email, data.personal.linkedin].filter(Boolean).join('  |  ')}</p>
      </header>
      <div className="banner-body">
        {data.summary && (
          <section>
            <h2>Professional Summary</h2>
            <p>{data.summary}</p>
          </section>
        )}
        {filled(data.skills).length > 0 && (
          <section>
            <h2>Core Competencies</h2>
            <div className="two-col-list">
              <ul>{left.map(item => <li key={item}>{item}</li>)}</ul>
              <ul>{right.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </section>
        )}
        <ExperienceBlock data={data} heading="Professional Experience" mode="banner" />
        <EducationBlock data={data} heading="Education" />
        <CertBlock data={data} heading="Certifications" />
      </div>
    </>
  );
}

function SidebarTeal({ data }: { data: ResumeData }) {
  return (
    <div className="sidebar-layout">
      <aside>
        <Photo data={data} className="sidebar-photo" />
        <ul className="sidebar-contact">
          {data.personal.location && <li>{data.personal.location}</li>}
          {data.personal.phone && <li>{data.personal.phone}</li>}
          {data.personal.email && <li>{data.personal.email}</li>}
          {data.personal.linkedin && <li>{data.personal.linkedin}</li>}
        </ul>
        {data.summary && (
          <section>
            <h2>Professional Summary</h2>
            <p>{data.summary}</p>
          </section>
        )}
        {filled(data.skills).length > 0 && (
          <section>
            <h2>Skills</h2>
            <ul>{filled(data.skills).map(item => <li key={item}>{item}</li>)}</ul>
          </section>
        )}
      </aside>
      <div className="sidebar-main">
        <h1>{data.personal.fullName || 'Your name'}</h1>
        <ExperienceBlock data={data} heading="Work History" mode="sidebar" />
        <EducationBlock data={data} heading="Education" stacked />
        {filled(data.achievements).length > 0 && (
          <section>
            <h2>Accomplishments</h2>
            <ul>{filled(data.achievements).map(item => <li key={item}>{item}</li>)}</ul>
          </section>
        )}
        <CertBlock data={data} heading="Certifications" />
      </div>
    </div>
  );
}

function ClassicCenter({ data }: { data: ResumeData }) {
  const [left, right] = splitTwo(data.skills);
  return (
    <div className="classic-body">
      <header className="classic-header">
        <div className="monogram">{initials(data.personal.fullName)}</div>
        <h1>{data.personal.fullName || 'Your name'}</h1>
        <p>{[data.personal.email, data.personal.phone, data.personal.location].filter(Boolean).join('  |  ')}</p>
      </header>
      {data.summary && (
        <section>
          <h2>Professional Summary</h2>
          <p>{data.summary}</p>
        </section>
      )}
      <ExperienceBlock data={data} heading="Experience" mode="split" />
      <EducationBlock data={data} heading="Education" />
      {filled(data.skills).length > 0 && (
        <section>
          <h2>Skills</h2>
          <div className="two-col-list">
            <ul>{left.map(item => <li key={item}>{item}</li>)}</ul>
            <ul>{right.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>
      )}
      <CertBlock data={data} heading="Certification" stacked />
    </div>
  );
}

function RailLayout({ data, variant }: { data: ResumeData; variant: 'executive' | 'professional' }) {
  const professional = variant === 'professional';
  const railSkills = data.skills;
  const qualifications = professional ? data.achievements : [];
  return (
    <>
      <div className="rail-bar" />
      <div className="rail-layout">
        <div className="rail-main">
          <h1>{data.personal.fullName || 'Your name'}</h1>
          {data.summary && (
            <section>
              <h2>{professional ? 'Professional Summary' : 'Summary'}</h2>
              <p>{data.summary}</p>
            </section>
          )}
          {filled(qualifications).length > 0 && (
            <section>
              <h2>Summary of Qualifications</h2>
              <ul>{filled(qualifications).map(item => <li key={item}>{item}</li>)}</ul>
            </section>
          )}
          <ExperienceBlock data={data} heading={professional ? 'Work History' : 'Experience'} mode={professional ? 'stack' : 'rail'} />
          {!professional && <EducationBlock data={data} heading="Education" />}
        </div>
        <aside className="rail-side">
          <Photo data={data} className="rail-photo" />
          {contactItems(data).length > 0 && (
            <section>
              <h2>Contact</h2>
              {data.personal.location && <p><strong>Address:</strong> {data.personal.location}</p>}
              {data.personal.phone && <p><strong>Phone:</strong> {data.personal.phone}</p>}
              {data.personal.email && <p><strong>Email:</strong> {data.personal.email}</p>}
              {data.personal.linkedin && <p><strong>LinkedIn:</strong> {data.personal.linkedin}</p>}
            </section>
          )}
          {filled(railSkills).length > 0 && (
            <section>
              <h2>Skills</h2>
              <ul>{filled(railSkills).map(item => <li key={item}>{item}</li>)}</ul>
            </section>
          )}
          {professional && <EducationBlock data={data} heading="Education" stacked />}
          {professional && <CertBlock data={data} heading="Certifications" stacked />}
        </aside>
      </div>
    </>
  );
}

function EntryClassic({ data }: { data: ResumeData }) {
  const [left, right] = splitTwo(data.skills);
  return (
    <>
      <div className="entry-bar" />
      <div className="entry-body">
        <header className="entry-header">
          <h1>{data.personal.fullName || 'Your name'}</h1>
          <p>{[data.personal.email, data.personal.phone, data.personal.location].filter(Boolean).join('  |  ')}</p>
        </header>
        {data.summary && (
          <section>
            <h2>Professional Summary</h2>
            <p>{data.summary}</p>
          </section>
        )}
        <ExperienceBlock data={data} heading="Work History" mode="dated" />
        {filled(data.skills).length > 0 && (
          <section>
            <h2>Skills</h2>
            <div className="two-col-list">
              <ul>{left.map(item => <li key={item}>{item}</li>)}</ul>
              <ul>{right.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </section>
        )}
        <EducationBlock data={data} heading="Education" />
        <CertBlock data={data} heading="Certifications" />
      </div>
    </>
  );
}

function ProfessionalBanner({ data }: { data: ResumeData }) {
  const [left, right] = splitTwo(data.skills);
  return (
    <>
      <header className="pro-banner">
        <div className="pro-initials">{initials(data.personal.fullName)}</div>
        <div>
          <h1>{data.personal.fullName || 'Your name'}</h1>
          {data.personal.location && <p>{data.personal.location}</p>}
          <p>{[data.personal.email, data.personal.phone].filter(Boolean).join('  /  ')}</p>
        </div>
      </header>
      <div className="pro-body">
        {data.summary && (
          <section>
            <h2>Professional Summary</h2>
            <p>{data.summary}</p>
          </section>
        )}
        <ExperienceBlock data={data} heading="Work History" mode="dated-right" />
        {filled(data.skills).length > 0 && (
          <section>
            <h2>Skills</h2>
            <div className="two-col-list">
              <ul>{left.map(item => <li key={item}>{item}</li>)}</ul>
              <ul>{right.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </section>
        )}
        <EducationBlock data={data} heading="Education" stacked />
        <CertBlock data={data} heading="Certifications" />
      </div>
    </>
  );
}

function ExperienceBlock({
  data,
  heading,
  mode,
}: {
  data: ResumeData;
  heading: string;
  mode: 'banner' | 'stack' | 'sidebar' | 'split' | 'rail' | 'dated' | 'dated-right';
}) {
  const jobs = data.experience.filter(item => item.title || item.company || item.summary || item.bullets.some(Boolean));
  if (!jobs.length) return null;
  return (
    <section>
      <h2>{heading}</h2>
      {jobs.map(item => (
        <div className={'resume-job mode-' + mode} key={item.id}>
          {mode === 'split' || mode === 'dated' ? (
            <>
              <div className="job-meta">
                <strong>{item.company}{item.location ? '  |  ' + item.location : ''}</strong>
                <span>{item.title}</span>
                <em>{dates(item.start, item.end, item.current)}</em>
              </div>
              <div>
                {item.summary && <p className="job-summary">{item.summary}</p>}
                <ul>{filled(item.bullets).map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
              </div>
            </>
          ) : mode === 'sidebar' ? (
            <>
              <p className="job-dates">{dates(item.start, item.end, item.current)}</p>
              <p><strong>{[item.title, item.company].filter(Boolean).join(' ')}{item.location ? '  |  ' + item.location : ''}</strong></p>
              {item.summary && <p className="job-summary">{item.summary}</p>}
              <ul>{filled(item.bullets).map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
            </>
          ) : mode === 'rail' ? (
            <>
              <p><strong>{[item.company, dates(item.start, item.end, item.current)].filter(Boolean).join(', ')}</strong></p>
              <p className="resume-job-loc">{[item.title, item.location].filter(Boolean).join(' – ')}</p>
              {item.summary && <p className="job-summary">{item.summary}</p>}
              <ul>{filled(item.bullets).map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
            </>
          ) : (
            <>
              <div className="resume-job-head">
                <strong>
                  {mode === 'banner'
                    ? <>{item.title}{item.start || item.end || item.current ? '  |  ' + dates(item.start, item.end, item.current) : ''}</>
                    : <>{item.title}{mode === 'dated-right' && item.company ? '  /  ' + item.company : ''}{mode === 'dated-right' && item.location ? '  ·  ' + item.location : ''}</>}
                </strong>
                {(mode === 'dated-right' || mode === 'stack') && <span>{dates(item.start, item.end, item.current)}</span>}
              </div>
              {mode === 'banner' && <p className="resume-job-loc">{item.company}</p>}
              {mode === 'stack' && <p className="resume-job-loc">{[item.company, item.location].filter(Boolean).join(' – ')}</p>}
              {item.summary && <p className="job-summary">{item.summary}</p>}
              <ul>{filled(item.bullets).map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
            </>
          )}
        </div>
      ))}
    </section>
  );
}

function EducationBlock({ data, heading, stacked = false }: { data: ResumeData; heading: string; stacked?: boolean }) {
  const items = data.education.filter(item => item.school || item.degree);
  if (!items.length) return null;
  return (
    <section>
      <h2>{heading}</h2>
      {items.map(item => (
        <div className="resume-edu" key={item.id}>
          {stacked ? (
            <>
              {(item.end || item.start) && <p className="job-dates">{dates(item.start, item.end)}</p>}
              <p><strong>{[item.degree, item.field].filter(Boolean).join('  |  ')}</strong></p>
              <p>{item.school}</p>
            </>
          ) : (
            <p><strong>{[item.degree, item.field].filter(Boolean).join(', ')}</strong>{item.school ? ', ' + item.school : ''}{item.end ? ', ' + item.end : ''}</p>
          )}
          {item.details && item.details.split('\n').filter(Boolean).map(line => <p key={line}>{line}</p>)}
        </div>
      ))}
    </section>
  );
}

function CertBlock({ data, heading, stacked = false }: { data: ResumeData; heading: string; stacked?: boolean }) {
  const items = data.certifications.filter(item => item.name);
  if (!items.length) return null;
  return (
    <section>
      <h2>{heading}</h2>
      {items.map(item => (
        stacked ? (
          <div className="resume-edu" key={item.id}>
            {item.issuer && <p>{item.issuer}</p>}
            <p><strong>{item.name}</strong></p>
            {item.year && <p className="job-dates">{item.year}</p>}
          </div>
        ) : (
          <p key={item.id}>{[item.name, item.issuer, item.year].filter(Boolean).join(' · ')}</p>
        )
      ))}
    </section>
  );
}

export function ExpandableDocument({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="expandable-doc">
      <div className="expandable-doc-frame">{children}</div>
      <button className="btn btn-light" type="button" onClick={() => setOpen(true)}>Expand full-page preview</button>
      {open && (
        <div className="doc-modal" role="dialog" aria-modal="true" aria-label={label}>
          <div className="doc-modal-bar">
            <strong>{label}</strong>
            <button className="btn" type="button" onClick={() => setOpen(false)}>Close preview</button>
          </div>
          <div className="doc-modal-body">{children}</div>
        </div>
      )}
    </div>
  );
}
