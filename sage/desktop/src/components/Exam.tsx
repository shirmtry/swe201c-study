import type { ClientAttempt } from "../../../shared/protocol";
import { formatClock } from "../lib/format";

interface ExamProps {
  attempt: ClientAttempt;
  answers: Record<string, string[]>;
  index: number;
  remainingMs: number;
  questionActiveMs: number;
  online: boolean;
  synced: boolean;
  blocked: boolean;
  submitting: boolean;
  notice: string | null;
  offlineMode?: boolean;
  onSelect(questionId: string, optionId: string, multiSelect: boolean, requiredSelections: number): void;
  onNavigate(nextIndex: number): void;
  onSubmit(): void;
}

function letter(position: number): string {
  return String.fromCharCode(65 + position);
}

export default function Exam({
  attempt,
  answers,
  index,
  remainingMs,
  questionActiveMs,
  online,
  synced,
  blocked,
  submitting,
  notice,
  offlineMode = false,
  onSelect,
  onNavigate,
  onSubmit,
}: ExamProps) {
  const question = attempt.questions[index];
  if (!question) return null;
  const selected = answers[question.id] ?? [];
  const answeredCount = attempt.questions.filter((item) => (answers[item.id] ?? []).length > 0).length;
  const unansweredCount = attempt.questions.length - answeredCount;
  const progress = Math.round((answeredCount / attempt.questions.length) * 100);

  return (
    <main className="exam-layout">
      <section className="exam-main">
        <div className="exam-head">
          <div>
            <p className="eyebrow">Question {index + 1} of {attempt.questions.length}</p>
            <h1 className="question-title">{question.prompt}</h1>
            <p className="question-meta">
              {question.topic}
              {question.multiSelect ? ` · select ${question.requiredSelections} answers` : " · single answer"}
            </p>
          </div>
          <div className="timer-block">
            <span className="timer-label">Time remaining</span>
            <span className={`timer-value ${remainingMs < 300_000 ? "timer-low" : ""}`}>{formatClock(remainingMs)}</span>
            <span className="timer-note">{offlineMode ? "Fixed 60-minute deadline" : "Deadline set by the server"}</span>
          </div>
        </div>

        <div className="progress-row">
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="progress-copy">
            {answeredCount} answered · {unansweredCount} unanswered
          </span>
        </div>

        {!online ? (
          <div className="banner banner-danger">
            <strong>Connection lost.</strong> Answering and navigation are paused. The server deadline keeps running and
            will not be extended. Local changes stay unconfirmed until the connection returns.
          </div>
        ) : null}
        {notice ? <div className="banner banner-warn">{notice}</div> : null}

        <div className="options" role="group" aria-label="Answer options">
          {question.options.map((option, position) => {
            const isSelected = selected.includes(option.id);
            return (
              <button
                key={option.id}
                type="button"
                className={`option ${isSelected ? "option-selected" : ""}`}
                aria-pressed={isSelected}
                disabled={blocked || submitting}
                onClick={() => onSelect(question.id, option.id, question.multiSelect, question.requiredSelections)}
              >
                <span className="option-letter">{letter(position)}</span>
                <span className="option-text">{option.text}</span>
                <span className="option-state">{isSelected ? "Selected" : ""}</span>
              </button>
            );
          })}
        </div>

        <div className="exam-controls">
          <button
            type="button"
            className="ghost"
            onClick={() => onNavigate(Math.max(0, index - 1))}
            disabled={index === 0 || submitting}
          >
            ← Previous
          </button>
          <span className="question-time" title="Active time on this question">
            Active on this question: {formatClock(questionActiveMs)}
          </span>
          <button
            type="button"
            className="ghost"
            onClick={() => onNavigate(Math.min(attempt.questions.length - 1, index + 1))}
            disabled={index === attempt.questions.length - 1 || submitting}
          >
            Next →
          </button>
        </div>
      </section>

      <aside className="exam-side">
        <div className="side-panel">
          <h2>Questions</h2>
          <div className="nav-grid">
            {attempt.questions.map((item, position) => {
              const answered = (answers[item.id] ?? []).length > 0;
              const active = position === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-cell ${answered ? "nav-answered" : "nav-empty"} ${active ? "nav-active" : ""}`}
                  onClick={() => onNavigate(position)}
                  aria-current={active ? "step" : undefined}
                  aria-label={`Question ${position + 1}${answered ? ", answered" : ", unanswered"}`}
                  disabled={submitting}
                >
                  {position + 1}
                </button>
              );
            })}
          </div>
          <div className="legend">
            <span><i className="legend-dot legend-answered" /> answered</span>
            <span><i className="legend-dot legend-empty" /> unanswered</span>
            <span><i className="legend-dot legend-active" /> current</span>
          </div>
        </div>

        <div className="side-panel">
          <h2>Submission</h2>
          <p className="side-copy">
            You can revisit any question before submitting. Once submitted, the score is final.
          </p>
          <p className={`sync-line ${synced ? "sync-ok" : "sync-warn"}`}>
            {synced ? "All changes synchronized" : "Changes not yet synchronized"}
          </p>
          {unansweredCount > 0 ? (
            <p className="side-warn">{unansweredCount} question{unansweredCount === 1 ? "" : "s"} still unanswered.</p>
          ) : null}
          <button
            type="button"
            className="primary"
            onClick={onSubmit}
            disabled={blocked || submitting}
          >
            {submitting ? "Submitting…" : "Submit examination"}
          </button>
        </div>
      </aside>
    </main>
  );
}
