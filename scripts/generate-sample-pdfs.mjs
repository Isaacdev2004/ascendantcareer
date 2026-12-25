import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const docs = [
  {
    file: 'entry-level-resume.pdf',
    title: 'Jordan Hale',
    subtitle: 'Operations assistant',
    contact: 'Austin, TX  |  jordan.hale@example.com  |  555-0148',
    blocks: [
      ['Summary', ['Recent graduate with internship experience in scheduling, customer follow-up, and spreadsheet reporting. Seeking an entry-level operations role.']],
      ['Experience', [
        'Operations Intern  |  2025  |  Northline Supply, Austin, TX',
        'Prepared weekly shipment logs for a 12-person warehouse team and flagged late orders the same day.',
        'Updated customer records after delivery calls and kept the shared tracker current for supervisors.',
        'Campus Desk Assistant  |  2023-2025  |  Westbridge College, Austin, TX',
        'Scheduled advising appointments and answered routine questions for first-year students.',
      ]],
      ['Education', ['B.A. Business Administration  |  2025  |  Westbridge College']],
      ['Skills', ['Excel, Google Sheets, calendar management, customer email, inventory logs']],
    ],
  },
  {
    file: 'professional-resume.pdf',
    title: 'Priya Nandakumar',
    subtitle: 'Senior financial analyst',
    contact: 'Chicago, IL  |  priya.nandakumar@example.com',
    blocks: [
      ['Summary', ['Financial analyst with seven years in forecasting, monthly close support, and variance reporting for multi-site operations.']],
      ['Experience', [
        'Senior Financial Analyst  |  2021-Present  |  Harbor & Pine Retail, Chicago, IL',
        'Built the monthly forecast pack used by regional managers across 18 stores.',
        'Reduced close commentary time by standardizing variance notes for recurring cost lines.',
        'Financial Analyst  |  2018-2021  |  Harbor & Pine Retail, Chicago, IL',
        'Reconciled store-level actuals against plan and prepared briefing notes for finance leadership.',
      ]],
      ['Education', ['B.S. Accounting  |  2018  |  Lakeview University']],
      ['Skills', ['Forecasting, variance analysis, Excel modeling, month-end reporting, stakeholder briefings']],
    ],
  },
  {
    file: 'management-resume.pdf',
    title: 'Marcus Ellison',
    subtitle: 'Customer operations manager',
    contact: 'Atlanta, GA  |  marcus.ellison@example.com  |  555-0192',
    blocks: [
      ['Summary', ['Operations manager leading a support and fulfillment team, with a record of service levels, coaching, and process repair.']],
      ['Experience', [
        'Customer Operations Manager  |  2020-Present  |  Field & Co., Atlanta, GA',
        'Lead 14 specialists handling order issues, replacements, and account escalations.',
        'Raised first-response completion by rewriting the intake checklist and daily huddle.',
        'Team Supervisor  |  2016-2020  |  Field & Co., Atlanta, GA',
        'Coached new hires and published the weekly quality sample for leadership review.',
      ]],
      ['Education', ['B.A. Communications  |  2015  |  Redmont State']],
      ['Skills', ['Team leadership, SLA reporting, coaching, process documentation, workforce planning']],
    ],
  },
  {
    file: 'executive-resume.pdf',
    title: 'Helen Okonkwo',
    subtitle: 'Director of operations',
    contact: 'Dallas, TX  |  helen.okonkwo@example.com',
    blocks: [
      ['Summary', ['Operations director accountable for multi-site service delivery, budget control, and leadership bench strength.']],
      ['Experience', [
        'Director of Operations  |  2019-Present  |  Meridian Home Care, Dallas, TX',
        'Direct operations across 9 locations and a regional management team of 11.',
        'Reset the staffing model after turnover rose, then held coverage through the following two quarters.',
        'Regional Manager  |  2014-2019  |  Meridian Home Care, Houston, TX',
        'Oversaw four sites and introduced a weekly operating review used by the director team.',
      ]],
      ['Education', ['MBA  |  2014  |  Calder Business School', 'B.S. Health Administration  |  2009  |  Weston College']],
      ['Skills', ['Multi-site operations, budgeting, leadership development, service quality, executive reporting']],
    ],
  },
  {
    file: 'csuite-resume.pdf',
    title: 'David Brennan',
    subtitle: 'Chief operating officer',
    contact: 'Boston, MA  |  david.brennan@example.com',
    blocks: [
      ['Summary', ['COO with responsibility for operating cadence, cross-functional delivery, and integration after growth.']],
      ['Experience', [
        'Chief Operating Officer  |  2018-Present  |  Northbridge Analytics, Boston, MA',
        'Lead operations, client delivery, and internal planning for a 220-person firm.',
        'Installed a monthly operating review that joined sales forecasts to delivery capacity.',
        'VP, Client Delivery  |  2013-2018  |  Northbridge Analytics, Boston, MA',
        'Built the delivery management layer and standardized project reviews for enterprise accounts.',
      ]],
      ['Education', ['MBA  |  2011  |  Eastmere University', 'B.A. Economics  |  2006  |  Eastmere University']],
      ['Skills', ['Operating cadence, executive leadership, integration, capacity planning, board reporting']],
    ],
  },
  {
    file: 'board-resume.pdf',
    title: 'Amara Voss',
    subtitle: 'Board director and former CFO',
    contact: 'New York, NY  |  amara.voss@example.com',
    blocks: [
      ['Summary', ['Former CFO offering audit, risk, and capital-allocation experience for boards that need financial oversight.']],
      ['Board service', [
        'Independent Director  |  2022-Present  |  Linden Mutual Foundation',
        'Serve on the audit committee and review quarterly investment and reserve reports.',
        'Advisory Board Member  |  2019-2022  |  East River Skills Fund',
        'Advised on grant controls and annual budget presentation to trustees.',
      ]],
      ['Executive experience', [
        'Chief Financial Officer  |  2012-2021  |  Pellham Instruments, Newark, NJ',
        'Led finance, treasury, and external reporting for a manufacturer selling in North America and Europe.',
      ]],
      ['Education', ['CPA  |  Illinois', 'MBA  |  2004  |  Harlow University', 'B.S. Accounting  |  1999  |  Harlow University']],
    ],
  },
  {
    file: 'executive-biography.pdf',
    title: 'Helen Okonkwo',
    subtitle: 'Director of Operations, Meridian Home Care',
    contact: 'Illustrative executive biography',
    blocks: [
      ['Biography', [
        'Helen Okonkwo is Director of Operations at Meridian Home Care, where she leads service delivery across nine locations. She joined the organization as a regional manager and later took responsibility for staffing, quality reviews, and operating budgets.',
        'Before Meridian, she worked in health administration roles that required close coordination with clinical leads and family caregivers. She holds an MBA from Calder Business School and a B.S. in Health Administration from Weston College.',
        'Helen is known inside the company for practical operating reviews and for developing managers who can run a site without daily intervention.',
      ]],
    ],
  },
  {
    file: 'cover-letter.pdf',
    title: 'Priya Nandakumar',
    subtitle: 'Application for Senior Financial Analyst',
    contact: 'Chicago, IL  |  priya.nandakumar@example.com',
    blocks: [
      ['Letter', [
        'Dear Hiring Manager,',
        'I am applying for the Senior Financial Analyst role. In my current work at Harbor & Pine Retail, I prepare the monthly forecast pack used by regional managers and write the variance notes that explain recurring cost movement.',
        'Before that, I reconciled store-level actuals against plan and briefed finance leadership on the exceptions that needed a decision. I would welcome a conversation about how that reporting work fits your team.',
        'Sincerely,',
        'Priya Nandakumar',
      ]],
    ],
  },
];

function escapePdf(text) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrap(text, width) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const next = current ? current + ' ' + word : word;
    if (next.length > width) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildPdf(doc) {
  const commands = [];
  let y = 740;
  const add = (text, size, font, x = 54) => {
    commands.push(`BT /${font} ${size} Tf ${x} ${y} Td (${escapePdf(text)}) Tj ET`);
    y -= size + 6;
  };

  add('ILLUSTRATIVE SAMPLE - fictional demonstration document', 9, 'F1');
  y -= 8;
  add(doc.title, 18, 'F2');
  add(doc.subtitle, 12, 'F1');
  add(doc.contact, 10, 'F1');
  y -= 8;

  for (const [heading, lines] of doc.blocks) {
    add(heading.toUpperCase(), 11, 'F2');
    for (const line of lines) {
      for (const part of wrap(line, 92)) {
        if (y < 54) break;
        add(part, 10, 'F1');
      }
    }
    y -= 6;
  }

  const stream = commands.join('\n');
  const objects = [];
  objects.push('1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n');
  objects.push('2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n');
  objects.push('3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >> endobj\n');
  objects.push(`4 0 obj << /Length ${Buffer.byteLength(stream)} >> stream\n${stream}\nendstream endobj\n`);
  objects.push('5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >> endobj\n');
  objects.push('6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >> endobj\n');

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const object of objects) {
    offsets.push(Buffer.byteLength(pdf));
    pdf += object;
  }
  const xref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return pdf;
}

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'samples');
mkdirSync(outDir, { recursive: true });
for (const doc of docs) {
  writeFileSync(join(outDir, doc.file), buildPdf(doc));
}
console.log('Wrote', docs.length, 'sample PDFs to public/samples');
