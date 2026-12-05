import { navigate } from '../lib/store.js';
import { IconBook, IconPen } from './Icons.jsx';

function Item({ exam, active, onPick }) {
  const Icon = exam.group === 'PE' ? IconPen : IconBook;
  return (
    <button
      onClick={() => {
        navigate(`exam/${exam.slug}`);
        onPick?.();
      }}
      className="group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm"
      style={{
        background: active ? 'var(--accent-soft)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--text)',
        fontWeight: active ? 600 : 500,
      }}
    >
      <Icon className="h-4 w-4 shrink-0" style={{ color: active ? 'var(--accent)' : 'var(--muted)' }} />
      <span className="min-w-0 flex-1">
        <span className="block truncate">{exam.title}</span>
        <span className="block truncate text-[11px]" style={{ color: 'var(--muted)' }}>
          {exam.subtitle}
        </span>
      </span>
      <span
        className="shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold"
        style={{
          background: active ? 'var(--accent)' : 'var(--surface-2)',
          color: active ? '#fff' : 'var(--muted)',
        }}
      >
        {exam.totalQuestions} câu
      </span>
    </button>
  );
}

export default function Sidebar({ exams, activeSlug, onPick }) {
  const groups = [
    { key: 'FE', label: 'Final Exam', icon: IconBook },
    { key: 'PE', label: 'Practical Exam', icon: IconPen },
  ];
  return (
    <nav className="flex h-full flex-col gap-5 overflow-y-auto p-3 scroll-area">
      {groups.map((g) => {
        const list = exams.filter((e) => e.group === g.key);
        if (!list.length) return null;
        return (
          <div key={g.key}>
            <p
              className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wide"
              style={{ color: 'var(--muted)' }}
            >
              <g.icon className="h-3.5 w-3.5" />
              {g.label}
              <span className="ml-auto rounded px-1" style={{ background: 'var(--surface-2)' }}>
                {list.length}
              </span>
            </p>
            <div className="flex flex-col gap-1">
              {list.map((exam) => (
                <Item key={exam.slug} exam={exam} active={exam.slug === activeSlug} onPick={onPick} />
              ))}
            </div>
          </div>
        );
      })}
      <p className="mt-auto px-2 text-[11px] leading-relaxed" style={{ color: 'var(--muted)' }}>
        Đáp án FE: OCR + verify SWE201C. Đáp án PE: AI đề xuất.
      </p>
    </nav>
  );
}
