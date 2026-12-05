// Builds `pe/` — a standalone, deployable static site that contains ONLY the
// three practical exams (PE): B5, NO1 and NO2. FE papers are deliberately left
// out. The folder has no build step: open `pe/index.html` or deploy the folder
// straight to any static host (Vercel included).
//
//   node scripts/build-pe-folder.mjs
//
// Sources: public/data/<slug>.json and public/images/<slug>/*
// The exam text and the solutions are kept intact; only whitespace/Unicode is
// normalised so the same markdown renders identically everywhere.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'pe');
const dataOut = join(out, 'data');
const imagesOut = join(out, 'images');
const vendorOut = join(out, 'vendor');

const PAPERS = [
  { slug: 'b5', label: 'B5' },
  { slug: 'no1', label: 'NO1' },
  { slug: 'no2', label: 'NO2' },
];

function clean(value) {
  return String(value ?? '')
    .normalize('NFC')
    .replace(/\r\n?/g, '\n')
    .replace(/\u00a0/g, ' ')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function cleanField(value) {
  if (Array.isArray(value)) return value.map(cleanField);
  if (value && typeof value === 'object') {
    const next = {};
    for (const [key, item] of Object.entries(value)) next[key] = cleanField(item);
    return next;
  }
  return typeof value === 'string' ? clean(value) : value;
}

function normalizePaper(slug) {
  const source = join(root, 'public', 'data', `${slug}.json`);
  if (!existsSync(source)) throw new Error(`missing source paper: ${source}`);
  const paper = cleanField(JSON.parse(readFileSync(source, 'utf8')));

  paper.questions = (paper.questions || []).map((q, index) => ({
    ...q,
    id: q.id || `q${q.number || index + 1}`,
    number: Number(q.number || index + 1),
    content: clean(q.content),
    answer: clean(q.answer),
    notes: clean(q.notes),
    diagram: clean(q.diagram),
  }));
  paper.caseStudy = clean(paper.caseStudy);
  paper.title = clean(paper.title);
  paper.subtitle = clean(paper.subtitle);
  return paper;
}

rmSync(dataOut, { recursive: true, force: true });
rmSync(imagesOut, { recursive: true, force: true });
rmSync(vendorOut, { recursive: true, force: true });
mkdirSync(dataOut, { recursive: true });
mkdirSync(imagesOut, { recursive: true });
mkdirSync(vendorOut, { recursive: true });

const papers = [];
for (const { slug } of PAPERS) {
  const paper = normalizePaper(slug);
  writeFileSync(join(dataOut, `${slug}.json`), `${JSON.stringify(paper, null, 2)}\n`, 'utf8');
  cpSync(join(root, 'public', 'images', slug), join(imagesOut, slug), { recursive: true });
  papers.push({
    slug: paper.slug,
    title: paper.title,
    subtitle: paper.subtitle,
    totalPoints: paper.totalPoints,
    totalQuestions: paper.questions.length,
    source: paper.source,
  });
}

writeFileSync(
  join(dataOut, 'index.json'),
  `${JSON.stringify(
    {
      title: 'SWE201C · PE',
      subtitle: 'Bài thực hành — B5 · NO1 · NO2',
      papers,
    },
    null,
    2,
  )}\n`,
  'utf8',
);

// Bundle the renderers locally so the site works from file:// and offline too.
cpSync(join(root, 'node_modules', 'marked', 'marked.min.js'), join(vendorOut, 'marked.min.js'));
cpSync(join(root, 'node_modules', 'mermaid', 'dist', 'mermaid.min.js'), join(vendorOut, 'mermaid.min.js'));

console.log(`pe folder ready: ${out}`);
console.log(`papers: ${papers.map((p) => `${p.slug} (${p.totalQuestions} câu)`).join(', ')}`);
