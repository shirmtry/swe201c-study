import { useEffect, useMemo, useRef, useState } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { navigate, useRevealed } from '../lib/store.js';
import {
  buildSessionFile,
  downloadJson,
  formatTime,
  questionSeconds,
  summarize,
  useQuizSession,
} from '../lib/quiz.js';
import Markdown from './Markdown.jsx';
import {
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconClose,
  IconDownload,
  IconEye,
  IconEyeOff,
  IconSpark,
  IconZoom,
} from './Icons.jsx';

const GREEN = { border: '#16a34a', bg: 'rgba(22,163,74,0.10)', text: '#166534', soft: '#dcfce7' };
const RED = { border: '#dc2626', bg: 'rgba(220,38,38,0.10)', text: '#b91c1c', soft: '#fee2e2' };

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

function TimerPill({ seconds, done }) {
  return (
    <span
      className="flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold tabular-nums"
      style={{ background: done ? 'var(--surface-2)' : 'var(--accent-soft)', color: done ? 'var(--muted)' : 'var(--accent)' }}
    >
      <IconClock className="h-3.5 w-3.5" /> {formatTime(seconds)}
    </span>
  );
}

function ResultPill({ entry, isCorrect }) {
  if (!entry) {
    return (
      <span
        className="rounded-lg px-2 py-0.5 text-[11px] font-semibold"
        style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}
      >
        Chưa chọn
      </span>
    );
  }
  return (
    <span
      className="rounded-lg px-2 py-0.5 text-[11px] font-bold"
      style={{ background: isCorrect ? GREEN.soft : RED.soft, color: isCorrect ? GREEN.text : RED.text }}
    >
      {isCorrect ? 'Đúng' : 'Sai'}
    </span>
  );
}

function QuestionCard({ q, highlight, quizMode, entry, seconds, sessionStartedAt, onStart, onAnswer, onUndo }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const done = Boolean(entry);
  const isCorrect = done && entry.selected === q.correctAnswer;

  useEffect(() => {
    if (quizMode && inView) onStart(q.number);
  }, [quizMode, inView, q.number, onStart, entry, sessionStartedAt]);

  return (
    <article
      ref={ref}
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
        {quizMode ? <ResultPill entry={entry} isCorrect={isCorrect} /> : null}
        {q.ocrFixed ? (
          <span className="rounded-lg px-2 py-0.5 text-[10px] font-semibold" style={{ background: '#fef3c7', color: '#92400e' }}>
            OCR đã fix
          </span>
        ) : null}
        {quizMode ? <TimerPill seconds={seconds} done={done} /> : null}
        {quizMode && !done ? (
          <span className="ml-auto text-[11px]" style={{ color: 'var(--muted)' }}>
            Chọn đáp án bên dưới
          </span>
        ) : null}
      </div>

      {/\*\*|`/.test(q.content || '') ? (
        <div className="md mt-3 text-[15px] font-medium leading-relaxed">
          <Markdown text={q.content} />
        </div>
      ) : (
        <p className="mt-3 whitespace-pre-line text-[15px] font-medium leading-relaxed">{q.content}</p>
      )}

      {q.options?.length ? (
        quizMode ? (
          <ul className="mt-3 flex flex-col gap-1.5">
            {q.options.map((o) => {
              const picked = entry?.selected === o.label;
              const right = done && o.label === q.correctAnswer;
              const wrong = done && picked && o.label !== q.correctAnswer;
              return (
                <li key={o.label}>
                  <button
                    type="button"
                    onClick={() => (done ? null : onAnswer(q.number, o.label))}
                    disabled={done}
                    aria-pressed={picked}
                    className="flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-sm disabled:cursor-default"
                    style={{
                      borderColor: right ? GREEN.border : wrong ? RED.border : picked ? 'var(--accent)' : 'var(--border)',
                      background: right ? GREEN.bg : wrong ? RED.bg : 'var(--surface-2)',
                      color: 'var(--text)',
                    }}
                  >
                    <span className="font-semibold" style={{ color: right ? GREEN.text : wrong ? RED.text : 'var(--accent)' }}>
                      {o.label}.
                    </span>
                    <span className="min-w-0 flex-1">{o.text}</span>
                    {right ? <IconCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: GREEN.text }} /> : null}
                    {wrong ? <IconClose className="mt-0.5 h-4 w-4 shrink-0" style={{ color: RED.text }} /> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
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
        )
      ) : null}

      {quizMode && done ? (
        <div className="mt-3 rounded-lg border p-2.5" style={{ borderColor: isCorrect ? GREEN.border : RED.border }}>
          <p className="text-[12px] font-semibold" style={{ color: isCorrect ? GREEN.text : RED.text }}>
            {isCorrect
              ? `Đúng — ${q.correctAnswer}. ${formatTime(entry.seconds)}`
              : `Sai — bạn chọn ${entry.selected}, đáp án ${q.correctAnswer} — ${formatTime(entry.seconds)}`}
          </p>
          {q.explanation ? (
            <Markdown text={q.explanation} className="mt-1" />
          ) : q.answer ? (
            <Markdown text={q.answer} className="mt-1" />
          ) : null}
          <button
            type="button"
            onClick={() => onUndo(q.number)}
            className="mt-2 rounded-lg border px-2 py-1 text-[11px] font-medium hover:bg-[var(--surface-2)]"
            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
          >
            Làm lại câu này
          </button>
        </div>
      ) : null}

      {!quizMode && q.notes ? (
        <p className="mt-3 rounded-lg border px-2.5 py-2 text-[12px]" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
          <span className="font-semibold" style={{ color: 'var(--text)' }}>
            Note:{' '}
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
                  <strong style={{ color: 'var(--accent)' }}>Answer: {q.correctAnswer}</strong>
                </p>
                {q.explanation ? <Markdown text={q.explanation} /> : null}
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

function SessionPanel({ summary, onDownload, onReset, onJump, hasSession }) {
  const pct = summary.answered ? summary.percentCorrect : 0;
  const rows = summary.list;
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div
        className="flex flex-wrap items-center gap-2 border-b px-4 py-2.5"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      >
        <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
          Phiên luyện
        </span>
        <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
          {summary.answered}/{summary.total} câu đã làm
        </span>
        <button
          onClick={onReset}
          className="ml-auto flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium hover:bg-[var(--surface-2)]"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <IconClock className="h-3.5 w-3.5" /> Phiên mới
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3 scroll-area">
        <section className="card p-4">
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold tabular-nums" style={{ color: pct >= 70 ? GREEN.text : pct >= 40 ? '#b45309' : RED.text }}>
              {pct}%
            </span>
            <span className="pb-1 text-[12px]" style={{ color: 'var(--muted)' }}>
              đúng / đã làm ({summary.correct} đúng · {summary.incorrect} sai)
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full" style={{ background: 'var(--surface-2)' }}>
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${summary.total ? Math.round((summary.answered / summary.total) * 100) : 0}%`,
                background: 'linear-gradient(90deg, var(--color-brand-500), var(--color-brand-700))',
              }}
            />
          </div>
          <div className="mt-1 flex justify-between text-[11px]" style={{ color: 'var(--muted)' }}>
            <span>
              đã làm {summary.answered}/{summary.total}
            </span>
            <span>đúng {summary.percentOfExam}% cả đề</span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { label: 'Thời gian phiên', value: formatTime(summary.durationSeconds) },
              { label: 'Tổng giờ làm bài', value: formatTime(summary.totalSeconds) },
              { label: 'Trung bình / câu', value: formatTime(summary.averageSeconds) },
              { label: 'Còn lại', value: `${summary.total - summary.answered} câu` },
            ].map((s) => (
              <div key={s.label} className="rounded-lg px-2.5 py-2" style={{ background: 'var(--surface-2)' }}>
                <p className="text-[10px] uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
                  {s.label}
                </p>
                <p className="text-sm font-semibold tabular-nums">{s.value}</p>
              </div>
            ))}
          </div>

          <button
            onClick={onDownload}
            disabled={!hasSession}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-white disabled:opacity-40"
            style={{ background: 'var(--accent)' }}
          >
            <IconDownload className="h-4 w-4" /> Tải session .json
          </button>
          <p className="mt-1.5 text-[10px] leading-snug" style={{ color: 'var(--muted)' }}>
            File gồm từng câu, đáp án đã chọn, đúng/sai, thời gian mỗi câu và phần trăm đúng.
          </p>
        </section>

        <section className="card overflow-hidden">
          <p className="border-b px-3 py-2 text-[11px] font-bold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
            Từng câu
          </p>
          <ul className="max-h-[420px] overflow-y-auto scroll-area">
            {rows.map(({ q, entry, seconds, isCorrect }) => (
              <li key={q.number}>
                <button
                  type="button"
                  onClick={() => onJump(q.number)}
                  className="flex w-full items-center gap-2 border-b px-3 py-1.5 text-left text-[12px] hover:bg-[var(--surface-2)]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <span className="w-12 shrink-0 font-semibold tabular-nums" style={{ color: 'var(--accent)' }}>
                    Câu {q.number}
                  </span>
                  <span className="min-w-0 flex-1 truncate" style={{ color: 'var(--muted)' }}>
                    {entry ? `chọn ${entry.selected} · đáp án ${q.correctAnswer}` : 'chưa làm'}
                  </span>
                  <span className="shrink-0 tabular-nums" style={{ color: 'var(--muted)' }}>
                    {formatTime(seconds)}
                  </span>
                  <span
                    className="w-14 shrink-0 rounded-md px-1 py-0.5 text-center text-[10px] font-bold"
                    style={
                      entry
                        ? { background: isCorrect ? GREEN.soft : RED.soft, color: isCorrect ? GREEN.text : RED.text }
                        : { background: 'var(--surface-2)', color: 'var(--muted)' }
                    }
                  >
                    {entry ? (isCorrect ? 'đúng' : 'sai') : '—'}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default function ExamView({ exam, prev, next, focusNumber }) {
  const canQuiz = exam.group === 'FE';
  const [mode, setMode] = useState(canQuiz ? 'quiz' : 'read');
  const quizMode = canQuiz && mode === 'quiz';

  const { revealed, reveal, hide, reset } = useRevealed(exam.slug);
  const { session, now, ensure, startQuestion, answerQuestion, undoAnswer, resetSession } = useQuizSession(
    exam.slug,
    quizMode,
  );
  const [mobileTab, setMobileTab] = useState('de');
  const [highlight, setHighlight] = useState(focusNumber || null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  const total = exam.questions.length;
  const shownCount = revealed.size;
  const pct = total ? Math.round((shownCount / total) * 100) : 0;
  const imageCount = exam.images?.length || 0;
  const summary = useMemo(() => summarize(exam, session, now), [exam, session, now]);

  useEffect(() => {
    if (quizMode) ensure();
  }, [quizMode, ensure]);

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
    () => [`${total} câu`, exam.totalPoints ? `${exam.totalPoints} điểm` : null, exam.source].filter(Boolean),
    [exam, total],
  );

  const handleDownload = () => {
    const started = session?.startedAt ? new Date(session.startedAt) : new Date();
    const stamp = started.toISOString().replace(/[:.]/g, '-').slice(0, 19);
    downloadJson(`session-${exam.slug}-${stamp}.json`, buildSessionFile(exam, session, now));
  };

  const handleReset = () => {
    if (window.confirm('Bắt đầu phiên luyện mới? Kết quả phiên hiện tại sẽ bị xoá (nhớ tải file .json trước nếu cần).')) {
      resetSession();
      setHighlight(null);
    }
  };

  const jumpTo = (number) => {
    setHighlight(number);
    document.getElementById(`q-${number}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById(`a-${number}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
          {exam.caseStudy ? 'Case study + câu hỏi' : 'Nội dung đề (OCR) + lựa chọn'}
        </span>
        {imageCount ? (
          <button
            onClick={() => navigate(`images/${exam.slug}`)}
            className="ml-auto flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium hover:bg-[var(--surface-2)]"
            style={{ borderColor: 'var(--border)' }}
          >
            <IconZoom className="h-3.5 w-3.5" /> Ảnh đề ({imageCount})
          </button>
        ) : null}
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
          </section>
        ) : null}
        {index.map((q) => (
          <QuestionCard
            key={q.id}
            q={q}
            highlight={highlight === q.number}
            quizMode={quizMode}
            entry={session?.answers?.[q.number] || null}
            seconds={questionSeconds(session, q.number, now)}
            sessionStartedAt={session?.startedAt}
            onStart={startQuestion}
            onAnswer={answerQuestion}
            onUndo={undoAnswer}
          />
        ))}
      </div>
    </div>
  );

  const right = quizMode ? (
    <SessionPanel
      summary={summary}
      hasSession={Boolean(session)}
      onDownload={handleDownload}
      onReset={handleReset}
      onJump={jumpTo}
    />
  ) : (
    <div className="flex h-full min-h-0 flex-col">
      <div
        className="flex flex-wrap items-center gap-2 border-b px-4 py-2.5"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      >
        <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
          Answer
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
              AI-suggested answer following SWE201C — short and focused. Cross-check with the course slides before
              submitting.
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
            {imageCount ? (
              <button
                onClick={() => navigate(`images/${exam.slug}`)}
                className="flex items-center gap-1 rounded-lg border px-2 py-0.5 font-medium hover:bg-[var(--surface-2)]"
                style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
              >
                <IconZoom className="h-3.5 w-3.5" /> Ảnh đề
              </button>
            ) : null}
            {canQuiz ? (
              <div className="flex items-center gap-0.5 rounded-lg border p-0.5" style={{ borderColor: 'var(--border)' }}>
                {[
                  { key: 'quiz', label: 'Luyện' },
                  { key: 'read', label: 'Đọc' },
                ].map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setMode(m.key)}
                    className="rounded-md px-2 py-0.5 font-semibold"
                    style={
                      mode === m.key
                        ? { background: 'var(--accent)', color: '#fff' }
                        : { color: 'var(--muted)' }
                    }
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            ) : null}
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
          { key: 'a', label: quizMode ? 'Phiên' : 'Đáp án' },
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
                style={{
                  width: `${quizMode ? (total ? Math.round((summary.answered / total) * 100) : 0) : pct}%`,
                  background: 'linear-gradient(90deg, var(--color-brand-500), var(--color-brand-700))',
                }}
              />
            </div>
            <span className="text-[11px] font-medium tabular-nums" style={{ color: 'var(--muted)' }}>
              {quizMode
                ? `${summary.answered}/${total} · ${summary.correct} đúng · ${summary.percentCorrect}%`
                : `${shownCount}/${total} · ${pct}%`}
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
    </div>
  );
}
