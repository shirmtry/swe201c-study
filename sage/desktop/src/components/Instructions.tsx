import { useState } from "react";

interface InstructionsProps {
  busy: boolean;
  offline: boolean;
  error: string | null;
  onStart(): void;
  onBack(): void;
}

export default function Instructions({ busy, offline, error, onStart, onBack }: InstructionsProps) {
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <main className="screen">
      <p className="eyebrow">Before you begin</p>
      <h1>Examination instructions</h1>
      <ol className="rules">
        {offline ? (
          <>
            <li>The examination contains exactly 50 questions, drawn at random from the 100-question bank (FE and FE-RE papers) stored on this device.</li>
            <li>You may move between questions and change any answer before you submit.</li>
            <li>Some questions require more than one answer; the question header shows how many to select.</li>
            <li>A 60-minute deadline starts when you press start. Closing the app does not pause or extend it.</li>
            <li>No internet connection is needed; the examination runs entirely offline.</li>
            <li>The score is calculated on this device the moment you submit.</li>
            <li>After a successful submission the result is available for 5 minutes, then it is deleted.</li>
          </>
        ) : (
          <>
            <li>The examination contains exactly 50 questions, selected at random for this attempt.</li>
            <li>You may move between questions and change any answer before you submit.</li>
            <li>The deadline is kept by the server. Closing the app does not pause or extend it.</li>
            <li>An internet connection is required at all times. If it drops, answering is blocked until it returns.</li>
            <li>Scores are calculated on the server; the answer key never reaches this computer.</li>
            <li>After a successful submission the result is available for 5 minutes, then it cannot be retrieved.</li>
          </>
        )}
      </ol>

      <label className="ack">
        <input type="checkbox" checked={acknowledged} onChange={(event) => setAcknowledged(event.target.checked)} />
        <span>
          {offline
            ? "I understand the 60-minute deadline keeps running even if I close the app."
            : "I understand this examination cannot run offline and that the server keeps the deadline."}
        </span>
      </label>

      {error ? <div className="banner banner-danger">{error}</div> : null}

      <div className="actions">
        <button type="button" className="primary" onClick={onStart} disabled={!acknowledged || busy}>
          {busy ? "Starting…" : "Start examination"}
        </button>
        <button type="button" className="ghost" onClick={onBack} disabled={busy}>
          Back
        </button>
      </div>
    </main>
  );
}
