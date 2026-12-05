import { formatDuration } from "../lib/format";

interface WelcomeProps {
  apiBaseUrl: string;
  offline: boolean;
  eligibleQuestions: number;
  durationSeconds: number;
  onContinue(): void;
  onRetry(): void;
}

export default function Welcome({ apiBaseUrl, offline, eligibleQuestions, durationSeconds, onContinue, onRetry }: WelcomeProps) {
  return (
    <main className="screen">
      <div className="hero">
        <p className="eyebrow">SWE201C · Software engineering</p>
        <h1>{offline ? "Practice examination" : "Online examination"}</h1>
        <p className="lead">
          {offline
            ? "A timed assessment of 50 questions drawn at random from the 100-question bank built from the two FE papers (FE and FE-RE). It runs entirely on this device and needs no internet connection."
            : "A timed assessment of 50 randomly selected questions. The examination is scored on the server and requires an internet connection for its entire duration."}
        </p>
      </div>

      <div className="stat-grid">
        <div className="stat">
          <span className="stat-label">Questions</span>
          <span className="stat-value">50</span>
          <span className="stat-note">unique, randomly selected</span>
        </div>
        <div className="stat">
          <span className="stat-label">Duration</span>
          <span className="stat-value">{formatDuration(durationSeconds * 1000)}</span>
          <span className="stat-note">{offline ? "fixed deadline from start" : "server-controlled deadline"}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Result retention</span>
          <span className="stat-value">5 minutes</span>
          <span className="stat-note">then the result is deleted</span>
        </div>
      </div>

      <ul className="checklist">
        {offline ? (
          <>
            <li>
              <strong>Works offline.</strong> The full question bank is stored inside the application; nothing is downloaded.
            </li>
            <li>
              <strong>Scored on this device.</strong> Answers are checked against the bundled key when you submit.
            </li>
            <li>
              <strong>Timed per question.</strong> Active time is measured while the question is on screen.
            </li>
          </>
        ) : (
          <>
            <li>
              <strong>Online only.</strong> Answers and navigation are sent to the examination service while you work.
            </li>
            <li>
              <strong>Scored on the server.</strong> The answer key is never stored in this application.
            </li>
            <li>
              <strong>Timed per question.</strong> Active time is measured while the question is on screen.
            </li>
          </>
        )}
      </ul>

      <div className="actions">
        <button type="button" className="primary" onClick={onContinue}>
          Continue to instructions
        </button>
        <button type="button" className="ghost" onClick={onRetry}>
          {offline ? "Reload examination" : "Re-check connection"}
        </button>
      </div>

      <footer className="meta">
        <span>Service: {apiBaseUrl || "not configured"}</span>
        <span>
          Question bank: {eligibleQuestions} {offline ? "questions bundled" : "eligible questions"}
        </span>
        <a className="bank-link" href="/study/">
          Đáp án &amp; ảnh đề
        </a>
      </footer>
    </main>
  );
}
