// Merge English text from scripts/i18n/<slug>.json into each folder's answer.json
// and regenerate answer.md (English labels) from the merged data.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('.');
const I18N = path.join(ROOT, 'scripts', 'i18n');

const EXAMS = [
  { slug: 'fe', folder: 'SWE201c - SP26 - FE', label: 'Final Exam' },
  { slug: 're', folder: 'SWE201c - SP26 - FE - RE', label: 'Final Exam (RE)' },
  { slug: 'pe-b5', folder: 'swe201c-sp26-b5-pe', label: 'Practical Exam — B5 (HOBS)' },
  { slug: 'pe-no1', folder: 'swe201c-sp26-no1-pe', label: 'Practical Exam — NO1 (CSCMS)' },
  { slug: 'pe-no2', folder: 'swe201c-sp26-no2-pe', label: 'Practical Exam — NO2 (CMS)' },
];

const str = (v) => (typeof v === 'string' ? v.trim() : '');

for (const exam of EXAMS) {
  const jsonPath = path.join(ROOT, exam.folder, 'answer.json');
  const mdPath = path.join(ROOT, exam.folder, 'answer.md');
  const overridePath = path.join(I18N, `${exam.slug}.json`);

  if (!fs.existsSync(jsonPath)) {
    console.warn('missing', jsonPath);
    continue;
  }

  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const overrides = fs.existsSync(overridePath) ? JSON.parse(fs.readFileSync(overridePath, 'utf8')) : {};

  for (const q of data.questions || []) {
    const o = overrides[String(q.number)];
    if (!o) continue;
    if (o.explanation) q.explanation = o.explanation;
    if (o.answer) q.answer = o.answer;
    if (o.content) q.content = o.content;
    if ('note' in o) q.notes = o.note || '';
  }

  fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + '\n');

  const lines = [];
  lines.push(`# ${data.examTitle || exam.folder}`);
  lines.push('');
  const sourceBits = [data.examType, data.source, data.processedAt].filter(Boolean);
  if (sourceBits.length) lines.push(`> ${sourceBits.join(' — ')}`);
  lines.push('');
  const count = (data.questions || []).length;
  lines.push(
    `${count} multiple-choice question${count === 1 ? '' : 's'}${data.totalPoints ? ` · ${data.totalPoints} points` : ''}. Answers, solutions and notes are written in English.`,
  );
  if (data.answerSource === 'ai_suggested') {
    lines.push('');
    lines.push('**AI-suggested answer** following SWE201C — short and focused. Cross-check with the course slides before submitting.');
  }
  lines.push('');

  if (str(data.caseStudy)) {
    lines.push('## Case study');
    lines.push('');
    for (const para of data.caseStudy.split('\n').filter(Boolean)) {
      lines.push(para.trim());
      lines.push('');
    }
  }

  for (const q of data.questions || []) {
    lines.push(`## Question ${q.number}`);
    lines.push('');
    if (q.points) lines.push(`*${q.points} point${q.points === 1 ? '' : 's'}*`);
    lines.push('');
    lines.push('**Question:** ' + String(q.content || '').replace(/\n+/g, '\n\n'));
    lines.push('');
    for (const o of q.options || []) lines.push(`- ${o.label}. ${o.text}`);
    lines.push('');
    if (q.correctAnswer) lines.push(`**Answer:** ${q.correctAnswer}`);
    if (q.correctAnswers?.length) lines.push(`**Answer:** ${q.correctAnswers.join(', ')}`);
    lines.push('');
    if (q.answer) {
      lines.push('**Solution:**');
      lines.push('');
      lines.push(q.answer);
      lines.push('');
    }
    if (q.explanation) {
      lines.push('**Explanation:** ' + q.explanation);
      lines.push('');
    }
    if (q.notes) {
      lines.push('**Note:** ' + q.notes);
      lines.push('');
    }
    if (q.diagram) {
      lines.push('```mermaid');
      lines.push(q.diagram);
      lines.push('```');
      lines.push('');
    }
  }

  fs.writeFileSync(mdPath, lines.join('\n'));
  console.log('updated', exam.slug, '·', count, 'questions');
}
