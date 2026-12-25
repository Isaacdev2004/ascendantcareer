import { FormEvent, useEffect, useMemo, useState } from 'react';
import { supabase, supabaseConfigured } from '../lib/supabase';
import { downloadResumeDocx, downloadResumePdf } from './exportResume';
import { extractResumeText, resumeFromImportedText } from './importResume';
import { createResume, deleteResume, getResume, listResumes, saveResume } from './storage';
import { resumeTemplates } from './templates';
import {
  emptyResume,
  newId,
  SECTION_LABELS,
  tightenWording,
  type ResumeData,
  type ResumeRecord,
  type ResumeSectionId,
} from './types';
import './builder.css';

type BuilderRoute = {
  view: 'home' | 'login' | 'register' | 'templates' | 'editor';
  resumeId?: string;
};

function parseBuilderRoute(route: string): BuilderRoute {
  if (route === 'builder/login') return { view: 'login' };
  if (route === 'builder/register') return { view: 'register' };
  if (route === 'builder/templates') return { view: 'templates' };
  if (route.startsWith('builder/edit/')) return { view: 'editor', resumeId: route.split('/')[2] };
  return { view: 'home' };
}

export default function BuilderApp({ route }: { route: string }) {
  const parsed = parseBuilderRoute(route);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState('');
  const [userId, setUserId] = useState('');

  useEffect(() => {
    if (!supabase) {
      setReady(true);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user.email ?? '');
      setUserId(data.session?.user.id ?? '');
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? '');
      setUserId(session?.user.id ?? '');
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (!ready) return <div className="builder-shell"><p className="builder-main">Loading resume builder…</p></div>;

  return (
    <div className="builder-shell">
      <header className="builder-top">
        <a href="#/">Ascendant Career</a>
        <nav className="builder-actions">
          <a href="#/builder">Dashboard</a>
          {userId ? (
            <button className="btn" type="button" onClick={() => supabase?.auth.signOut()}>Sign out</button>
          ) : (
            <>
              <a href="#/builder/login">Log in</a>
              <a className="btn" href="#/builder/register">Register</a>
            </>
          )}
        </nav>
      </header>
      <div className="builder-main">
        {!supabaseConfigured && (
          <article className="builder-card">
            <h1>Resume builder needs Supabase</h1>
            <p>Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, then reload. Accounts and saved resumes cannot run without that database.</p>
          </article>
        )}
        {supabaseConfigured && !userId && parsed.view !== 'login' && parsed.view !== 'register' && (
          <AuthPanel mode="login" />
        )}
        {supabaseConfigured && (parsed.view === 'login' || parsed.view === 'register') && (
          <AuthPanel mode={parsed.view} />
        )}
        {supabaseConfigured && userId && parsed.view === 'home' && <Dashboard email={email} />}
        {supabaseConfigured && userId && parsed.view === 'templates' && <TemplateGallery />}
        {supabaseConfigured && userId && parsed.view === 'editor' && parsed.resumeId && (
          <ResumeEditor resumeId={parsed.resumeId} />
        )}
      </div>
    </div>
  );
}

function AuthPanel({ mode }: { mode: 'login' | 'register' }) {
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError('');
    setMessage('');
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim();
    const password = String(form.get('password') ?? '');
    const fullName = String(form.get('fullName') ?? '').trim();
    try {
      if (mode === 'register') {
        const { data, error: signError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (signError) throw signError;
        if (!data.session) {
          setMessage('Account created. If email confirmation is required, open the message from Supabase, then log in.');
          return;
        }
      } else {
        const { error: signError } = await supabase.auth.signInWithPassword({ email, password });
        if (signError) throw signError;
      }
      window.location.hash = '#/builder';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not complete that request.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="builder-card builder-auth" onSubmit={onSubmit}>
      <h1>{mode === 'register' ? 'Create your account' : 'Log in to the resume builder'}</h1>
      {mode === 'register' && (
        <label>Full name
          <input name="fullName" required autoComplete="name" />
        </label>
      )}
      <label>Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>Password
        <input name="password" type="password" required minLength={8} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      {message && <p>{message}</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'register' ? 'Register' : 'Log in'}</button>
      <p className="builder-note">
        {mode === 'register' ? <>Already registered? <a href="#/builder/login">Log in</a></> : <>Need an account? <a href="#/builder/register">Register</a></>}
      </p>
    </form>
  );
}

function Dashboard({ email }: { email: string }) {
  const [resumes, setResumes] = useState<ResumeRecord[]>([]);
  const [error, setError] = useState('');

  async function refresh() {
    try {
      setResumes(await listResumes());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load resumes.');
    }
  }

  useEffect(() => { void refresh(); }, []);

  async function startBlank(templateId = 'classic') {
    const record = await createResume({ title: 'Untitled resume', templateId, data: emptyResume() });
    window.location.hash = '#/builder/edit/' + record.id;
  }

  async function onUpload(file: File | undefined) {
    if (!file) return;
    try {
      const text = await extractResumeText(file);
      const record = await createResume({
        title: file.name.replace(/\.[^.]+$/, ''),
        templateId: 'classic',
        data: resumeFromImportedText(text),
      });
      window.location.hash = '#/builder/edit/' + record.id;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not read that file.');
    }
  }

  return (
    <>
      <h1>Your resumes</h1>
      <p>Signed in as {email}. You can only open documents saved to this account.</p>
      <div className="builder-actions">
        <button className="btn" type="button" onClick={() => void startBlank()}>Start from scratch</button>
        <a className="btn btn-light" href="#/builder/templates">Choose a template</a>
        <label className="btn btn-light">
          Upload existing resume
          <input type="file" accept=".pdf,.docx,.txt" hidden onChange={event => void onUpload(event.target.files?.[0])} />
        </label>
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="builder-grid">
        {resumes.map(resume => (
          <article className="resume-row" key={resume.id}>
            <h3>{resume.title}</h3>
            <p>Template: {resume.templateId}</p>
            <div className="builder-actions">
              <a className="btn" href={'#/builder/edit/' + resume.id}>Edit</a>
              <button type="button" onClick={() => void deleteResume(resume.id).then(refresh)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function TemplateGallery() {
  async function choose(templateId: string) {
    const record = await createResume({ title: 'Untitled resume', templateId, data: emptyResume() });
    window.location.hash = '#/builder/edit/' + record.id;
  }

  return (
    <>
      <h1>Resume templates</h1>
      <p>Choose a layout. You can change it later in the editor. Templates do not add experience you did not enter.</p>
      <div className="builder-grid">
        {resumeTemplates.map(template => (
          <article className="template-card" key={template.id}>
            <h3>{template.name}</h3>
            <p>{template.description}</p>
            <button className="btn" type="button" onClick={() => void choose(template.id)}>Use this template</button>
          </article>
        ))}
      </div>
    </>
  );
}

function ResumeEditor({ resumeId }: { resumeId: string }) {
  const [record, setRecord] = useState<ResumeRecord | null>(null);
  const [status, setStatus] = useState('Loading…');
  const [error, setError] = useState('');

  useEffect(() => {
    getResume(resumeId).then(found => {
      if (!found) {
        setError('That resume is not available on this account.');
        setStatus('');
        return;
      }
      setRecord(found);
      setStatus('Loaded');
    }).catch(err => setError(err instanceof Error ? err.message : 'Could not open resume.'));
  }, [resumeId]);

  useEffect(() => {
    if (!record) return;
    const timer = window.setTimeout(() => {
      saveResume(record).then(() => setStatus('Saved')).catch(err => setError(err instanceof Error ? err.message : 'Save failed.'));
    }, 700);
    setStatus('Saving…');
    return () => window.clearTimeout(timer);
  }, [record]);

  if (error) return <p className="form-error">{error}</p>;
  if (!record) return <p>{status}</p>;

  const data = record.data;
  const setData = (next: ResumeData) => setRecord({ ...record, data: next });

  return (
    <>
      <div className="builder-actions">
        <a href="#/builder">Back to dashboard</a>
        <span>{status}</span>
        <button className="btn" type="button" onClick={() => downloadResumePdf(record.title, data)}>Download PDF</button>
        <button className="btn btn-light" type="button" onClick={() => void downloadResumeDocx(record.title, data)}>Download DOCX</button>
      </div>
      <div className="editor-layout">
        <div className="editor-pane">
          <label>Resume title
            <input value={record.title} onChange={event => setRecord({ ...record, title: event.target.value })} />
          </label>
          <label>Template
            <select value={record.templateId} onChange={event => setRecord({ ...record, templateId: event.target.value })}>
              {resumeTemplates.map(template => <option key={template.id} value={template.id}>{template.name}</option>)}
            </select>
          </label>
          <PersonalEditor data={data} setData={setData} />
          <SectionOrder data={data} setData={setData} />
          <SummaryEditor data={data} setData={setData} />
          <ExperienceEditor data={data} setData={setData} />
          <ListEditor label="Achievements" values={data.achievements} onChange={achievements => setData({ ...data, achievements })} />
          <ListEditor label="Skills" values={data.skills} onChange={skills => setData({ ...data, skills })} />
          <EducationEditor data={data} setData={setData} />
          <CertificationEditor data={data} setData={setData} />
          {data.importNotes && (
            <>
              <h2>Imported text</h2>
              <p className="builder-note">This is the text extracted from your file. Copy only facts you confirm into the fields above. The builder does not invent missing jobs, degrees, or results.</p>
              <pre className="import-notes">{data.importNotes}</pre>
            </>
          )}
        </div>
        <div className="preview-pane">
          <h2>Live preview</h2>
          <ResumePreview data={data} templateId={record.templateId} />
        </div>
      </div>
    </>
  );
}

function PersonalEditor({ data, setData }: { data: ResumeData; setData: (data: ResumeData) => void }) {
  const personal = data.personal;
  const set = (key: keyof typeof personal, value: string) => setData({ ...data, personal: { ...personal, [key]: value } });
  return (
    <>
      <h2>Personal information</h2>
      <label>Full name<input value={personal.fullName} onChange={event => set('fullName', event.target.value)} /></label>
      <label>Headline<input value={personal.headline} onChange={event => set('headline', event.target.value)} /></label>
      <label>Email<input value={personal.email} onChange={event => set('email', event.target.value)} /></label>
      <label>Phone<input value={personal.phone} onChange={event => set('phone', event.target.value)} /></label>
      <label>Location<input value={personal.location} onChange={event => set('location', event.target.value)} /></label>
      <label>LinkedIn<input value={personal.linkedin} onChange={event => set('linkedin', event.target.value)} /></label>
      <label>Website<input value={personal.website} onChange={event => set('website', event.target.value)} /></label>
    </>
  );
}

function SectionOrder({ data, setData }: { data: ResumeData; setData: (data: ResumeData) => void }) {
  function move(from: number, to: number) {
    const next = [...data.sectionOrder];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    setData({ ...data, sectionOrder: next });
  }

  return (
    <>
      <h2>Section order</h2>
      <p className="builder-note">Drag a section to change the order on the resume.</p>
      <ul className="section-order">
        {data.sectionOrder.map((id, index) => (
          <li
            key={id}
            draggable
            onDragStart={event => event.dataTransfer.setData('text/plain', String(index))}
            onDragOver={event => event.preventDefault()}
            onDrop={event => {
              event.preventDefault();
              move(Number(event.dataTransfer.getData('text/plain')), index);
            }}
          >
            <span>{SECTION_LABELS[id]}</span>
            <span>
              <button type="button" onClick={() => index > 0 && move(index, index - 1)}>Up</button>
              <button type="button" onClick={() => index < data.sectionOrder.length - 1 && move(index, index + 1)}>Down</button>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function SummaryEditor({ data, setData }: { data: ResumeData; setData: (data: ResumeData) => void }) {
  return (
    <>
      <h2>Professional summary</h2>
      <label>Summary
        <textarea rows={5} value={data.summary} onChange={event => setData({ ...data, summary: event.target.value })} />
      </label>
      <button type="button" onClick={() => setData({ ...data, summary: tightenWording(data.summary) })}>Tighten wording of this summary</button>
      <p className="builder-note">Tightening only edits words you already entered. It does not add employers, titles, or results.</p>
    </>
  );
}

function ExperienceEditor({ data, setData }: { data: ResumeData; setData: (data: ResumeData) => void }) {
  return (
    <>
      <h2>Employment history</h2>
      {data.experience.map((item, index) => (
        <div className="repeat-block" key={item.id}>
          <label>Job title<input value={item.title} onChange={event => updateExperience(data, setData, index, { title: event.target.value })} /></label>
          <label>Company<input value={item.company} onChange={event => updateExperience(data, setData, index, { company: event.target.value })} /></label>
          <label>Location<input value={item.location} onChange={event => updateExperience(data, setData, index, { location: event.target.value })} /></label>
          <label>Start<input value={item.start} onChange={event => updateExperience(data, setData, index, { start: event.target.value })} /></label>
          <label>End<input value={item.end} disabled={item.current} onChange={event => updateExperience(data, setData, index, { end: event.target.value })} /></label>
          <label className="check"><input type="checkbox" checked={item.current} onChange={event => updateExperience(data, setData, index, { current: event.target.checked })} /> Current role</label>
          <label>Achievements, one per line
            <textarea
              rows={4}
              value={item.bullets.join('\n')}
              onChange={event => updateExperience(data, setData, index, { bullets: event.target.value.split('\n') })}
            />
          </label>
          <button type="button" onClick={() => updateExperience(data, setData, index, { bullets: item.bullets.map(tightenWording) })}>Tighten wording of these bullets</button>
        </div>
      ))}
      <button type="button" onClick={() => setData({
        ...data,
        experience: [...data.experience, { id: newId(), title: '', company: '', location: '', start: '', end: '', current: false, bullets: [''] }],
      })}>Add a role</button>
    </>
  );
}

function updateExperience(data: ResumeData, setData: (data: ResumeData) => void, index: number, patch: Partial<ResumeData['experience'][number]>) {
  setData({
    ...data,
    experience: data.experience.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item),
  });
}

function EducationEditor({ data, setData }: { data: ResumeData; setData: (data: ResumeData) => void }) {
  return (
    <>
      <h2>Education</h2>
      {data.education.map((item, index) => (
        <div className="repeat-block" key={item.id}>
          <label>School<input value={item.school} onChange={event => updateEducation(data, setData, index, { school: event.target.value })} /></label>
          <label>Degree<input value={item.degree} onChange={event => updateEducation(data, setData, index, { degree: event.target.value })} /></label>
          <label>Field<input value={item.field} onChange={event => updateEducation(data, setData, index, { field: event.target.value })} /></label>
          <label>Start<input value={item.start} onChange={event => updateEducation(data, setData, index, { start: event.target.value })} /></label>
          <label>End<input value={item.end} onChange={event => updateEducation(data, setData, index, { end: event.target.value })} /></label>
          <label>Details<textarea rows={2} value={item.details} onChange={event => updateEducation(data, setData, index, { details: event.target.value })} /></label>
        </div>
      ))}
      <button type="button" onClick={() => setData({
        ...data,
        education: [...data.education, { id: newId(), school: '', degree: '', field: '', start: '', end: '', details: '' }],
      })}>Add education</button>
    </>
  );
}

function updateEducation(data: ResumeData, setData: (data: ResumeData) => void, index: number, patch: Partial<ResumeData['education'][number]>) {
  setData({
    ...data,
    education: data.education.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item),
  });
}

function CertificationEditor({ data, setData }: { data: ResumeData; setData: (data: ResumeData) => void }) {
  return (
    <>
      <h2>Certifications</h2>
      {data.certifications.map((item, index) => (
        <div className="repeat-block" key={item.id}>
          <label>Name<input value={item.name} onChange={event => updateCert(data, setData, index, { name: event.target.value })} /></label>
          <label>Issuer<input value={item.issuer} onChange={event => updateCert(data, setData, index, { issuer: event.target.value })} /></label>
          <label>Year<input value={item.year} onChange={event => updateCert(data, setData, index, { year: event.target.value })} /></label>
        </div>
      ))}
      <button type="button" onClick={() => setData({
        ...data,
        certifications: [...data.certifications, { id: newId(), name: '', issuer: '', year: '' }],
      })}>Add certification</button>
    </>
  );
}

function updateCert(data: ResumeData, setData: (data: ResumeData) => void, index: number, patch: Partial<ResumeData['certifications'][number]>) {
  setData({
    ...data,
    certifications: data.certifications.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item),
  });
}

function ListEditor({ label, values, onChange }: { label: string; values: string[]; onChange: (values: string[]) => void }) {
  return (
    <>
      <h2>{label}</h2>
      <label>{label}, one per line
        <textarea rows={4} value={values.join('\n')} onChange={event => onChange(event.target.value.split('\n'))} />
      </label>
    </>
  );
}

function ResumePreview({ data, templateId }: { data: ResumeData; templateId: string }) {
  const contact = useMemo(() => [
    data.personal.location, data.personal.email, data.personal.phone, data.personal.linkedin, data.personal.website,
  ].filter(Boolean).join(' · '), [data.personal]);

  return (
    <article className={'preview-sheet ' + templateId}>
      <h1>{data.personal.fullName || 'Your name'}</h1>
      {data.personal.headline && <p>{data.personal.headline}</p>}
      {contact && <p className="preview-meta">{contact}</p>}
      {data.sectionOrder.map(id => <PreviewSection key={id} id={id} data={data} />)}
    </article>
  );
}

function PreviewSection({ id, data }: { id: ResumeSectionId; data: ResumeData }) {
  if (id === 'summary' && data.summary) return <section><h2>Summary</h2><p>{data.summary}</p></section>;
  if (id === 'skills' && data.skills.filter(Boolean).length) return <section><h2>Skills</h2><p>{data.skills.filter(Boolean).join(', ')}</p></section>;
  if (id === 'achievements' && data.achievements.filter(Boolean).length) {
    return <section><h2>Achievements</h2><ul>{data.achievements.filter(Boolean).map(item => <li key={item}>{item}</li>)}</ul></section>;
  }
  if (id === 'experience' && data.experience.length) {
    return (
      <section>
        <h2>Experience</h2>
        {data.experience.map(item => (
          <div key={item.id}>
            <p><strong>{[item.title, item.company].filter(Boolean).join(', ')}</strong> {[item.start, item.current ? 'Present' : item.end].filter(Boolean).join(' – ')}</p>
            <ul>{item.bullets.filter(Boolean).map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
          </div>
        ))}
      </section>
    );
  }
  if (id === 'education' && data.education.length) {
    return (
      <section>
        <h2>Education</h2>
        {data.education.map(item => <p key={item.id}>{[item.degree, item.field, item.school, item.end].filter(Boolean).join(', ')}</p>)}
      </section>
    );
  }
  if (id === 'certifications' && data.certifications.length) {
    return (
      <section>
        <h2>Certifications</h2>
        {data.certifications.map(item => <p key={item.id}>{[item.name, item.issuer, item.year].filter(Boolean).join(' · ')}</p>)}
      </section>
    );
  }
  return null;
}
