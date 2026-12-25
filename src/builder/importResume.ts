import mammoth from 'mammoth';
import { emptyResume, type ResumeData } from './types';

async function readPdfText(file: File) {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();
  const buffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: buffer }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= pdf.numPages; i += 1) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    pages.push(content.items.map(item => ('str' in item ? item.str : '')).join(' '));
  }
  return pages.join('\n');
}

export async function extractResumeText(file: File) {
  const name = file.name.toLowerCase();
  if (name.endsWith('.txt')) return file.text();
  if (name.endsWith('.docx')) {
    const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return result.value;
  }
  if (name.endsWith('.pdf')) return readPdfText(file);
  throw new Error('Upload a PDF, DOCX, or TXT resume.');
}

export function resumeFromImportedText(text: string): ResumeData {
  const data = emptyResume();
  data.importNotes = text.trim();
  const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (lines[0] && lines[0].length < 80) data.personal.fullName = lines[0];
  const email = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  if (email) data.personal.email = email[0];
  const phone = text.match(/(\+?\d[\d\s().-]{8,}\d)/);
  if (phone) data.personal.phone = phone[0];
  return data;
}
