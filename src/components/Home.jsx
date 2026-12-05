import { navigate } from '../lib/store.js';
import { IconBook, IconChevronRight, IconPen } from './Icons.jsx';

function Card({ exam }) {
  const Icon = exam.group === 'PE' ? IconPen : IconBook;
  return (
    <button
      onClick={() => navigate(`exam/${exam.slug}`)}
      className="group card relative overflow-hidden p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lg"
      style={{ transitionDuration: '180ms' }}
    >
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-1 opacity-0 transition group-hover:opacity-100"
        style={{ background: 'linear-gradient(90deg, var(--color-brand-500), var(--color-brand-700))' }}
      />
      <div className="flex items-start gap-3">
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
          style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span
              className="rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              {exam.group}
            </span>
            <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
              {exam.examType}
            </span>
          </div>
          <h3 className="mt-1 truncate text-base font-semibold">{exam.title}</h3>
          <p className="truncate text-[12px]" style={{ color: 'var(--muted)' }}>
            {exam.subtitle}
          </p>
        </div>
        <IconChevronRight
          className="mt-1 h-4 w-4 shrink-0 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100"
          style={{ color: 'var(--accent)' }}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[11px]">
        <span className="rounded-lg px-2 py-1" style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}>
          {exam.totalQuestions} câu
        </span>
        {exam.totalPoints ? (
          <span className="rounded-lg px-2 py-1" style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}>
            {exam.totalPoints} điểm
          </span>
        ) : (
          <span className="rounded-lg px-2 py-1" style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}>
            trắc nghiệm
          </span>
        )}
        <span className="rounded-lg px-2 py-1" style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}>
          {exam.source}
        </span>
      </div>
    </button>
  );
}

export default function Home({ exams }) {
  const fe = exams.filter((e) => e.group === 'FE');
  const pe = exams.filter((e) => e.group === 'PE');
  const totalQ = exams.reduce((s, e) => s + (e.totalQuestions || 0), 0);

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-6 sm:px-6">
      <div className="card overflow-hidden">
        <div className="relative p-6 sm:p-8">
          <span
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{ background: 'radial-gradient(600px 200px at 15% 0%, var(--color-brand-500), transparent 70%)' }}
          />
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
            SWE201C · SP26
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Luyện đề song song — Đề & Đáp án</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            Đọc đề bên trái, mở đáp án bên phải. Toàn bộ đáp án FE được OCR từ ảnh gốc và verify theo chuẩn SWE201C; đáp án PE do AI
            đề xuất (ngắn gọn, trọng tâm). Tiến độ xem đáp án được lưu trên máy bạn.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            {[
              `${exams.length} đề`,
              `${fe.length} FE`,
              `${pe.length} PE`,
              `${totalQ} câu`,
            ].map((s) => (
              <span
                key={s}
                className="rounded-lg border px-2.5 py-1 font-medium"
                style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-7">
        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
          <IconBook className="h-4 w-4" /> Final Exam — trắc nghiệm
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {fe.map((exam) => (
            <Card key={exam.slug} exam={exam} />
          ))}
        </div>
      </section>

      <section className="mt-7">
        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
          <IconPen className="h-4 w-4" /> Practical Exam — tự luận
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {pe.map((exam) => (
            <Card key={exam.slug} exam={exam} />
          ))}
        </div>
      </section>
    </div>
  );
}
