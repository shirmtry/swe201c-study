import type { ExamResult } from "../../../shared/protocol";
import { formatDuration, formatClock } from "../lib/format";

export type ResultView = Omit<ExamResult, "resultToken">;

interface ResultProps {
  result: ResultView;
  remainingMs: number;
  offline?: boolean;
  onRetrieve(): void;
  onNewExam(): void;
}

function optionTexts(result: ResultView, questionId: string, ids: string[]): string {
  const question = result.questions.find((item) => item.questionId === questionId);
  if (!question) return ids.length === 0 ? "No answer" : ids.join(", ");
  const texts = ids.map((id) => question.options.find((option) => option.id === id)?.text ?? id);
  return texts.length === 0 ? "No answer" : texts.join(" · ");
}

export default function Result({ result, remainingMs, offline = false, onRetrieve, onNewExam }: ResultProps) {
  const expired = remainingMs <= 0;
  return (
    <main className="screen result-screen">
      <div className="result-head">
        <div>
          <p className="eyebrow">SWE201C examination result</p>
          <h1>
            {result.score.correct} / {result.score.total}
            <span className="percent">{result.score.percent}%</span>
          </h1>
          <p className="lead">
            Submitted {new Date(result.submittedAt).toLocaleString()}
            {result.late ? " · finalized at the server deadline" : ""}
          </p>
        </div>
        <div className="retention">
          <span className="timer-label">Result retention</span>
          <span className={`timer-value ${remainingMs < 300_000 ? "timer-low" : ""}`}>{formatClock(remainingMs)}</span>
          <span className="timer-note">
            {offline ? "Stored on this device until " : "Stored on the server until "}
            {new Date(result.expiresAt).toLocaleTimeString()}
          </span>
        </div>
      </div>

      {expired ? (
        <div className="banner banner-danger">
          The 5-minute retention period has ended. This report can no longer be retrieved
          {offline ? " from this device." : " from the server."}
        </div>
      ) : null}

      <div className="stat-grid">
        <div className="stat">
          <span className="stat-label">Correct</span>
          <span className="stat-value stat-ok">{result.score.correct}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Incorrect</span>
          <span className="stat-value stat-bad">{result.score.incorrect}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Unanswered</span>
          <span className="stat-value">{result.score.unanswered}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Total duration</span>
          <span className="stat-value">{formatDuration(result.timing.totalElapsedMs)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Average active time</span>
          <span className="stat-value">{formatDuration(result.timing.averageActiveTimeMs)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Questions viewed</span>
          <span className="stat-value">{result.timing.questionsViewed}</span>
        </div>
      </div>

      <p className="timing-note">{result.timing.note}</p>

      <section className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Question</th>
              <th>Result</th>
              <th>Time</th>
              <th>Visits</th>
              <th>Selected</th>
              <th>Correct</th>
            </tr>
          </thead>
          <tbody>
            {result.questions.map((question) => (
              <tr key={question.questionId} className={question.isCorrect ? "row-ok" : "row-bad"}>
                <td>{question.index}</td>
                <td>
                  <span className="cell-question">{question.prompt}</span>
                  {question.explanation ? <span className="cell-explain">{question.explanation}</span> : null}
                </td>
                <td>{question.isCorrect ? "Correct" : question.selectedOptionIds.length === 0 ? "Unanswered" : "Incorrect"}</td>
                <td>{formatDuration(question.timing.totalActiveTimeMs)}</td>
                <td>{question.timing.visitCount}</td>
                <td>{optionTexts(result, question.questionId, question.selectedOptionIds)}</td>
                <td>{optionTexts(result, question.questionId, question.correctOptionIds)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="actions">
        <button type="button" className="ghost" onClick={onRetrieve}>
          {offline ? "Retrieve stored result" : "Retrieve from server"}
        </button>
        <button type="button" className="primary" onClick={onNewExam}>
          Start a new examination
        </button>
      </div>
    </main>
  );
}
