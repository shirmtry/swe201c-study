interface ExpiredProps {
  offline?: boolean;
  onNewExam(): void;
  onRetry(): void;
}

export default function Expired({ offline = false, onNewExam, onRetry }: ExpiredProps) {
  return (
    <main className="screen screen-center">
      <div className="callout">
        <p className="eyebrow">Result unavailable</p>
        <h1>This result has expired</h1>
        <p className="lead">
          Completed results are available for exactly 5 minutes after a submission
          {offline ? " on this device" : " is scored by the server"}, then they cannot be retrieved. The original
          result cannot be reconstructed or re-issued.
        </p>
        <div className="actions">
          <button type="button" className="primary" onClick={onNewExam}>
            Start a new examination
          </button>
          <button type="button" className="ghost" onClick={onRetry}>
            Check again
          </button>
        </div>
      </div>
    </main>
  );
}
