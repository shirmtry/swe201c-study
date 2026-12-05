interface OfflineProps {
  title: string;
  message: string;
  apiBaseUrl: string;
  busy: boolean;
  blocking: boolean;
  onRetry(): void;
}

export default function Offline({ title, message, apiBaseUrl, busy, blocking, onRetry }: OfflineProps) {
  return (
    <main className="screen screen-center">
      <div className="callout callout-danger">
        <p className="eyebrow">Connection required</p>
        <h1>{title}</h1>
        <p className="lead">{message}</p>
        {blocking ? (
          <p className="callout-strong">
            Answering and navigation are disabled until the connection returns. The examination deadline keeps running on
            the server and is never extended.
          </p>
        ) : null}
        <p className="meta-line">Service: {apiBaseUrl || "not configured"}</p>
        <div className="actions">
          <button type="button" className="primary" onClick={onRetry} disabled={busy}>
            {busy ? "Reconnecting…" : "Retry connection"}
          </button>
        </div>
      </div>
    </main>
  );
}
