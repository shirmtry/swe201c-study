interface StatusBarProps {
  online: boolean;
  synced: boolean;
  remaining: string;
  questionActive: string;
  position: string;
  offlineMode?: boolean;
}

export default function StatusBar({
  online,
  synced,
  remaining,
  questionActive,
  position,
  offlineMode = false,
}: StatusBarProps) {
  return (
    <header className="statusbar">
      <div className="brand">
        <span className="brand-mark">S</span>
        <div>
          <p className="brand-title">SWE201C Examination</p>
          <p className="brand-sub">{offlineMode ? "Offline · bundled question bank" : "Online-only assessment"}</p>
        </div>
      </div>
      <div className="status-chips">
        <span className={`chip ${online ? "chip-online" : "chip-offline"}`}>
          <span className="dot" aria-hidden="true" /> {offlineMode ? "On device" : online ? "Online" : "Connection lost"}
        </span>
        <span className={`chip ${synced ? "chip-ok" : "chip-warn"}`}>
          {offlineMode ? (synced ? "Saved locally" : "Saving…") : synced ? "Synchronized" : "Not synchronized"}
        </span>
        <span className="chip chip-muted">{position}</span>
        <span
          className="chip chip-time"
          title={offlineMode ? "Remaining examination time" : "Server-authoritative remaining examination time"}
        >
          {remaining}
        </span>
        <span className="chip chip-muted" title="Current question active time">
          Q {questionActive}
        </span>
      </div>
    </header>
  );
}
