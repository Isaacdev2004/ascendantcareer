import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { jsPDF } from 'jspdf';
import { resolveTemplateId } from './templates';
import { SECTION_LABELS, type ResumeData, type ResumeSectionId } from './types';

function contactLine(data: ResumeData) {
  return [
    data.personal.location,
    data.personal.email,
    data.personal.phone,
    data.personal.linkedin,
    data.personal.website,
  ].filter(Boolean).join('  |  ');
}

function sectionLines(data: ResumeData, id: ResumeSectionId): string[] {
  if (id === 'summary') return data.summary ? [data.summary] : [];
  if (id === 'skills') return data.skills.length ? [data.skills.filter(Boolean).join(', ')] : [];
  if (id === 'achievements') return data.achievements.filter(Boolean);
  if (id === 'certifications') {
    return data.certifications
      .filter(item => item.name)
      .map(item => [item.name, item.issuer, item.year].filter(Boolean).join(' · '));
  }
  if (id === 'education') {
    return data.education.flatMap(item => {
      const heading = [item.degree, item.field, item.school].filter(Boolean).join(', ');
      const dates = [item.start, item.end].filter(Boolean).join(' – ');
      return [heading + (dates ? ' · ' + dates : ''), item.details].filter(Boolean);
    });
  }
  return data.experience.flatMap(item => {
    const dates = [item.start, item.current ? 'Current' : item.end].filter(Boolean).join(' – ');
    const heading = [item.title, item.company, item.location, dates].filter(Boolean).join(' · ');
    return [heading, item.summary, ...item.bullets.filter(Boolean).map(bullet => '• ' + bullet)].filter(Boolean) as string[];
  });
}

export function downloadResumePdf(title: string, data: ResumeData, templateId = 'professional-banner') {
  const layout = resolveTemplateId(templateId);
  const pdf = new jsPDF({ unit: 'pt', format: 'letter' });
  const margin = layout === 'executive-rail' || layout === 'classic-center' ? 64 : 54;
  const width = 612 - margin * 2;
  let y = margin;

  const ensure = (needed: number) => {
    if (y + needed > 792 - margin) {
      pdf.addPage();
      y = margin;
    }
  };

  const write = (text: string, size: number, bold = false, gap = 6) => {
    pdf.setFont(layout === 'classic-center' ? 'times' : 'helvetica', bold ? 'bold' : 'normal');
    pdf.setFontSize(size);
    const lines = pdf.splitTextToSize(text, width) as string[];
    for (const line of lines) {
      ensure(size + 6);
      pdf.text(line, margin, y);
      y += size + 4;
    }
    y += gap;
  };

  if (layout === 'executive-banner' || layout === 'professional-banner' || layout === 'entry-classic' || layout === 'sidebar-teal') {
    pdf.setFillColor(layout === 'sidebar-teal' ? 14 : 61, layout === 'sidebar-teal' ? 138 : 127, layout === 'executive-banner' ? 138 : 214);
    if (layout === 'executive-banner') pdf.setFillColor(11, 79, 138);
    pdf.rect(0, 0, 612, 18, 'F');
    y = 48;
  }

  write(data.personal.fullName || title, layout === 'executive-banner' ? 20 : 18, true, 4);
  if (data.personal.headline) write(data.personal.headline, 12, false, 4);
  const contact = contactLine(data);
  if (contact) write(contact, 10, false, 12);

  for (const id of data.sectionOrder) {
    const lines = sectionLines(data, id);
    if (!lines.length) continue;
    ensure(28);
    write(SECTION_LABELS[id].toUpperCase(), 11, true, 4);
    pdf.setDrawColor(layout === 'executive-banner' ? 11 : 61, layout === 'executive-banner' ? 79 : 127, layout === 'sidebar-teal' ? 168 : 214);
    pdf.line(margin, y - 8, 612 - margin, y - 8);
    for (const line of lines) write(line, 10, false, 3);
    y += 6;
  }

  pdf.save((data.personal.fullName || title || 'resume').replace(/\s+/g, '-') + '.pdf');
}

export async function downloadResumeDocx(title: string, data: ResumeData) {
  const children: Paragraph[] = [
    new Paragraph({
      heading: HeadingLevel.TITLE,
      children: [new TextRun({ text: data.personal.fullName || title, bold: true })],
    }),
  ];
  if (data.personal.headline) {
    children.push(new Paragraph({ children: [new TextRun(data.personal.headline)] }));
  }
  const contact = contactLine(data);
  if (contact) children.push(new Paragraph({ children: [new TextRun(contact)] }));

  for (const id of data.sectionOrder) {
    const lines = sectionLines(data, id);
    if (!lines.length) continue;
    children.push(new Paragraph({
      heading: HeadingLevel.HEADING_2,
      children: [new TextRun({ text: SECTION_LABELS[id], bold: true })],
    }));
    for (const line of lines) {
      children.push(new Paragraph({ children: [new TextRun(line)] }));
    }
  }

  const doc = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = (data.personal.fullName || title || 'resume').replace(/\s+/g, '-') + '.docx';
  link.click();
  URL.revokeObjectURL(url);
}
