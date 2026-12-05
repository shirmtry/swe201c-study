import { useEffect, useMemo, useRef, useState } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { navigate, useRevealed } from '../lib/store.js';
import Markdown from './Markdown.jsx';
import {
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconEye,
  IconEyeOff,
  IconSpark,
  IconZoom,
} from './Icons.jsx';

function Lightbox({ src, alt, onClose }) {
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/80 p-3 backdrop-blur-sm" onClick={onClose}>
      <div className="mb-2 flex items-center justify-between text-white">
        <span className="text-xs opacity-80">{alt}</span>
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setZoom((z) => !z)}
            className="rounded-lg border border-white/25 px-2 py-1 text-xs hover:bg-white/10"
          >
            {zoom ? 'Thu nhỏ' : 'Phóng to'}
          </button>
          <button onClick={onClose} className="rounded-lg border border-white/25 p-1 hover:bg-white/10" aria-label="Đóng">
            <IconClose className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto" onClick={(e) => e.stopPropagation()}>
        <img
          src={src}
          alt={alt}
          onClick={() => setZoom((z) => !z)}
          className={`mx-auto rounded-lg bg-white ${zoom ? 'max-w-none cursor-zoom-out' : 'max-h-full w-auto cursor-zoom-in'}`}
        />
      </div>
    </div>
  );
}

function Thumb({ src, label, onOpen }) {
  return (
    <button
      onClick={onOpen}
      className="group relative overflow-hidden rounded-lg border"
      style={{ borderColor: 'var(--border)' }}
      title="Bấm để xem ảnh gốc"
    >
      <img src={src} alt={label} className="h-24 w-full object-cover object-top opacity-90 transition group-hover:opacity-100" />
      <span
        className="absolute inset-x-0 bottom-0 flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium text-white"
        style={{ background: 'rgba(15,23,42,0.7)' }}
      >
        <IconZoom className="h-3 w-3" /> {label}
      </span>
    </button>
  );
}

function QuestionCard({ q, exam, onZoom, highlight }) {
  const isPE = exam.group === 'PE';
  return (
    <article
      id={`q-${q.number}`}
      className="card p-4"
      style={highlight ? { outline: '2px solid var(--accent)', outlineOffset: 2 } : undefined}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="rounded-lg px-2 py-0.5 text-[11px] font-bold"
          style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          Câu {q.number}
        </span>
        {q.points ? (
          <span className="rounded-lg px-2 py-0.5 text-[11px] font-semibold" style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}>
            {q.points} điểm
          </span>
        ) : null}
        {q.ocrFixed ? (
          <span className="rounded-lg px-2 py-0.5 text-[10px] font-semibold" style={{ background: '#fef3c7', color: '#92400e' }}>
            OCR đã fix
          </span>
        ) : null}
        {isPE ? (
          <span className="rounded-lg px-2 py-0.5 text-[10px]" style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}>
            AI đề xuất
          </span>
        ) : null}
      </div>

      {!isPE && q.image && (
        <button
          onClick={() => onZoom(q.image, `Câu ${q.number}`)}
          className="mt-3 block w-full overflow-hidden rounded-lg border"
          style={{ borderColor: 'var(--border)' }}
          title="Xem ảnh đề gốc"
        >
          <img src={q.image} alt={`Đề câu ${q.number}`} className="max-h-56 w-full object-contain object-top" decoding="async" />
        </button>
      )}

      <p className="mt-3 whitespace-pre-line text-[15px] font-medium leading-relaxed">{q.content}</p>

      {q.options?.length ? (
        <ul className="mt-3 flex flex-col gap-1.5">
          {q.options.map((o) => (
            <li key={o.label} className="flex gap-2 rounded-lg px-2 py-1.5 text-sm" style={{ background: 'var(--surface-2)' }}>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                {o.label}.
              </span>
              <span className="min-w-0 flex-1">{o.text}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {q.notes ? (
        <p className="mt-3 rounded-lg border px-2.5 py-2 text-[12px]" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
          <span className="font-semibold" style={{ color: 'var(--text)' }}>
            Ghi chú:{' '}
          </span>
          {q.notes}
        </p>
      ) : null}
    </article>
  );
}

function AnswerCard({ q, exam, shown, onShow, onHide, highlight }) {
  return (
    <article
      id={`a-${q.number}`}
      className="card p-4"
      style={highlight ? { outline: '2px solid var(--accent)', outlineOffset: 2 } : undefined}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="rounded-lg px-2 py-0.5 text-[11px] font-bold"
          style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          Câu {q.number}
        </span>
        {exam.group === 'FE' && q.correctAnswer ? (
          <span
            className="rounded-lg px-2 py-0.5 text-[11px] font-bold"
            style={{ background: shown ? '#dcfce7' : 'var(--surface-2)', color: shown ? '#166534' : 'var(--muted)' }}
          >
            Đáp án {q.correctAnswer}
          </span>
        ) : null}
        {q.points ? (
          <span className="rounded-lg px-2 py-0.5 text-[11px] font-semibold" style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}>
            {q.points} điểm
          </span>
        ) : null}
        <button
          onClick={shown ? onHide : onShow}
          className="ml-auto flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium hover:bg-[var(--surface-2)]"
          style={{ borderColor: 'var(--border)' }}
        >
          {shown ? <IconEyeOff className="h-3.5 w-3.5" /> : <IconEye className="h-3.5 w-3.5" />}
          {shown ? 'Ẩn đáp án' : 'Hiện đáp án'}
        </button>
      </div>

      {shown ? (
        <div className="mt-3">
          {exam.group === 'FE' ? (
            q.answer ? (
              <Markdown text={q.answer} />
            ) : (
              <div className="md">
                <p>
                  <strong style={{ color: 'var(--accent)' }}>Đáp án: {q.correctAnswer}</strong>
                </p>
                {q.explanation ? <p style={{ color: 'var(--muted)' }}>{q.explanation}</p> : null}
              </div>
            )
          ) : (
            <Markdown text={[q.answer || '', q.diagram ? '```mermaid\n' + q.diagram + '\n```' : ''].filter(Boolean).join('\n\n')} />
          )}
        </div>
      ) : (
        <p className="mt-3 text-[13px]" style={{ color: 'var(--muted)' }}>
          Đáp án đang ẩn — bấm “Hiện đáp án” để xem (hoặc dùng nút “Hiện tất cả” ở trên).
        </p>
      )}
    </article>
  );
}

export default function ExamView({ exam, prev, next, focusNumber }) {
  const { revealed, reveal, hide, reset } = useRevealed(exam.slug);
  const [zoom, setZoom] = useState(null);
  const [mobileTab, setMobileTab] = useState('de');
  const [highlight, setHighlight] = useState(focusNumber || null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  const total = exam.questions.length;
  const shownCount = revealed.size;
  const pct = total ? Math.round((shownCount / total) * 100) : 0;

  useEffect(() => {
    setHighlight(focusNumber || null);
    if (focusNumber) {
      setMobileTab('a');
      const t = setTimeout(() => {
        document.getElementById(`q-${focusNumber}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById(`a-${focusNumber}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => clearTimeout(t);
    }
  }, [focusNumber, exam.slug]);

  const index = exam.questions;
  const meta = useMemo(
    () => [
      `${total} câu`,
      exam.totalPoints ? `${exam.totalPoints} điểm` : null,
      exam.source,
    ].filter(Boolean),
    [exam, total]
  );

  const left = (
    <div className="flex h-full min-h-0 flex-col">
      <div
        className="flex flex-wrap items-center gap-2 border-b px-4 py-2.5"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      >
        <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
          Đề
        </span>
        <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
          {exam.caseStudy ? 'Case study + câu hỏi' : 'Ảnh đề gốc + nội dung'}
        </span>
      </div>
      <div ref={leftRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3 scroll-area">
        {exam.caseStudy ? (
          <section className="card p-4">
            <h3 className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
              Case study
            </h3>
            <div className="md mt-2 text-[14px]" style={{ color: 'var(--text)' }}>
              {exam.caseStudy.split('\n').filter(Boolean).map((p, i) => (
                <p key={i} className="mb-2 last:mb-0">
                  {p}
                </p>
              ))}
            </div>
            {exam.caseStudyImages?.length ? (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {exam.caseStudyImages.map((src, i) => (
                  <Thumb key={src} src={src} label={`Trang ${i + 1}`} onOpen={() => setZoom({ src, alt: `Case study — trang ${i + 1}` })} />
                ))}
              </div>
            ) : null}
          </section>
        ) : null}
        {index.map((q) => (
          <QuestionCard key={q.id} q={q} exam={exam} highlight={highlight === q.number} onZoom={(src, alt) => setZoom({ src, alt })} />
        ))}
      </div>
    </div>
  );

  const right = (
    <div className="flex h-full min-h-0 flex-col">
      <div
        className="flex flex-wrap items-center gap-2 border-b px-4 py-2.5"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      >
        <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
          Giải
        </span>
        <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
          {shownCount}/{total} đã mở
        </span>
        <div className="ml-auto flex items-center gap-1.5">
          <button
            onClick={() => reveal(index.map((q) => q.number))}
            className="flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium hover:bg-[var(--surface-2)]"
            style={{ borderColor: 'var(--border)' }}
          >
            <IconEye className="h-3.5 w-3.5" /> Hiện tất cả
          </button>
          <button
            onClick={() => (reset(), setHighlight(null))}
            className="flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium hover:bg-[var(--surface-2)]"
            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
          >
            <IconEyeOff className="h-3.5 w-3.5" /> Ẩn tất cả
          </button>
        </div>
      </div>
      <div ref={rightRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3 scroll-area">
        {exam.group === 'PE' ? (
          <div className="card flex items-start gap-2 p-3 text-[12px]" style={{ color: 'var(--muted)' }}>
            <IconSpark className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <p>
              Đáp án do AI đề xuất theo chuẩn SWE201C — ngắn gọn, trọng tâm. Đối chiếu lại với slide môn học trước khi nộp.
            </p>
          </div>
        ) : null}
        {index.map((q) => (
          <AnswerCard
            key={q.id}
            q={q}
            exam={exam}
            highlight={highlight === q.number}
            shown={revealed.has(q.number)}
            onShow={() => reveal(q.number)}
            onHide={() => hide(q.number)}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="mx-auto flex h-full max-w-[1500px] flex-col">
      <div className="px-3 pt-3 sm:px-4">
        <div className="card flex flex-wrap items-center gap-2 px-4 py-2.5">
          <span
            className="rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase"
            style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            {exam.group}
          </span>
          <h1 className="text-base font-semibold">{exam.title}</h1>
          <p className="hidden text-[12px] sm:block" style={{ color: 'var(--muted)' }}>
            {exam.subtitle}
          </p>
          <div className="ml-auto flex flex-wrap items-center gap-1.5 text-[11px]">
            {meta.map((m) => (
              <span key={m} className="rounded-lg px-2 py-0.5" style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}>
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-1 px-3 pt-2 lg:hidden sm:px-4">
        {[
          { key: 'de', label: 'Đề' },
          { key: 'a', label: 'Giải' },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setMobileTab(t.key)}
            className="flex-1 rounded-lg border px-3 py-1.5 text-sm font-medium"
            style={{
              borderColor: 'var(--border)',
              background: mobileTab === t.key ? 'var(--accent)' : 'var(--surface)',
              color: mobileTab === t.key ? '#fff' : 'var(--text)',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-2 min-h-0 flex-1 px-2 sm:px-4">
        <div className="hidden h-full lg:block">
          <PanelGroup direction="horizontal" autoSaveId="swe201c-split">
            <Panel defaultSize={45} minSize={25}>
              {left}
            </Panel>
            <PanelResizeHandle className="mx-1 w-1.5 rounded-full" style={{ background: 'var(--border)' }} />
            <Panel defaultSize={55} minSize={25}>
              {right}
            </Panel>
          </PanelGroup>
        </div>
        <div className="h-full lg:hidden">{mobileTab === 'de' ? left : right}</div>
      </div>

      <footer
        className="mt-2 border-t px-3 py-2.5 sm:px-4"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      >
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-2">
          <button
            disabled={!prev}
            onClick={() => prev && navigate(`exam/${prev.slug}`)}
            className="flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-medium disabled:opacity-40"
            style={{ borderColor: 'var(--border)' }}
          >
            <IconChevronLeft className="h-3.5 w-3.5" /> {prev ? prev.title : 'Đề trước'}
          </button>

          <div className="flex min-w-[150px] flex-1 items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ background: 'var(--surface-2)' }}>
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${pct}%`, background: 'linear-gradient(90deg, var(--color-brand-500), var(--color-brand-700))' }}
              />
            </div>
            <span className="text-[11px] font-medium tabular-nums" style={{ color: 'var(--muted)' }}>
              {shownCount}/{total} · {pct}%
            </span>
          </div>

          <button
            disabled={!next}
            onClick={() => next && navigate(`exam/${next.slug}`)}
            className="flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-medium disabled:opacity-40"
            style={{ borderColor: 'var(--border)' }}
          >
            {next ? next.title : 'Đề sau'} <IconChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>

      {zoom ? <Lightbox src={zoom.src} alt={zoom.alt} onClose={() => setZoom(null)} /> : null}
    </div>
  );
}
