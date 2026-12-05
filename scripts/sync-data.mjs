import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('.');
const OUT_DATA = path.join(ROOT, 'public', 'data');
const OUT_IMAGES = path.join(ROOT, 'public', 'images');

export const EXAMS = [
  { slug: 'fe', folder: 'SWE201c - SP26 - FE', group: 'FE', title: 'SP26 — FE', subtitle: 'Final Exam · 50 câu trắc nghiệm' },
  { slug: 're', folder: 'SWE201c - SP26 - FE - RE', group: 'FE', title: 'SP26 — FE (RE)', subtitle: 'Final Exam RE · 50 câu trắc nghiệm' },
  { slug: 'b5', folder: 'swe201c-sp26-b5-pe', group: 'PE', title: 'SP26 — B5 PE', subtitle: 'Practical Exam · Hotel Booking (HOBS)' },
  { slug: 'no1', folder: 'swe201c-sp26-no1-pe', group: 'PE', title: 'SP26 — NO1 PE', subtitle: 'Practical Exam · Convenient Store (CSCMS)' },
  { slug: 'no2', folder: 'swe201c-sp26-no2-pe', group: 'PE', title: 'SP26 — NO2 PE', subtitle: 'Practical Exam · Clinic Management (CMS)' },
];

fs.mkdirSync(OUT_DATA, { recursive: true });
fs.mkdirSync(OUT_IMAGES, { recursive: true });

const index = [];

for (const exam of EXAMS) {
  const src = path.join(ROOT, exam.folder, 'answer.json');
  if (!fs.existsSync(src)) {
    console.warn('missing', src);
    continue;
  }
  const data = JSON.parse(fs.readFileSync(src, 'utf8'));

  // images
  const imgDir = path.join(OUT_IMAGES, exam.slug);
  fs.rmSync(imgDir, { recursive: true, force: true });
  fs.mkdirSync(imgDir, { recursive: true });
  const files = fs
    .readdirSync(path.join(ROOT, exam.folder))
    .filter((f) => /\.(webp|png|jpe?g)$/i.test(f))
    .sort();
  files.forEach((f, i) => {
    fs.copyFileSync(path.join(ROOT, exam.folder, f), path.join(imgDir, `${String(i + 1).padStart(3, '0')}${path.extname(f).toLowerCase()}`));
  });
  const ext = files.length ? path.extname(files[0]).toLowerCase() : '.webp';

  const imageFor = (n) => `images/${exam.slug}/${String(n).padStart(3, '0')}${ext}`;

  const questions = (data.questions || []).map((q) => ({
    ...q,
    image: q.image && fs.existsSync(path.join(OUT_IMAGES, q.image)) ? q.image : q.image ? imageFor(q.number) : undefined,
  }));

  const payload = {
    slug: exam.slug,
    group: exam.group,
    title: exam.title,
    subtitle: exam.subtitle,
    examTitle: data.examTitle,
    examType: data.examType,
    source: data.source,
    processedAt: data.processedAt,
    totalQuestions: data.totalQuestions ?? questions.length,
    totalPoints: data.totalPoints,
    caseStudy: data.caseStudy,
    caseStudyImages: exam.group === 'PE' ? files.map((_, i) => imageFor(i + 1)) : undefined,
    questions,
  };

  fs.writeFileSync(path.join(OUT_DATA, `${exam.slug}.json`), JSON.stringify(payload, null, 2));

  index.push({
    slug: exam.slug,
    group: exam.group,
    title: exam.title,
    subtitle: exam.subtitle,
    examType: data.examType,
    totalQuestions: payload.totalQuestions,
    totalPoints: payload.totalPoints,
    source: data.source,
    withAnswers: questions.every((q) => q.correctAnswer || q.answer),
  });
  console.log('synced', exam.slug, '·', questions.length, 'câu', '·', files.length, 'ảnh');
}

fs.writeFileSync(path.join(OUT_DATA, 'index.json'), JSON.stringify({ exams: index }, null, 2));
console.log('index written:', index.length, 'exams');
