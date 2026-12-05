interface ConfirmSubmitProps {
  answeredCount: number;
  unansweredCount: number;
  online: boolean;
  offline?: boolean;
  onCancel(): void;
  onConfirm(): void;
}

export default function ConfirmSubmit({
  answeredCount,
  unansweredCount,
  online,
  offline = false,
  onCancel,
  onConfirm,
}: ConfirmSubmitProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="submit-title">
      <div className="modal">
        <p className="eyebrow">Confirm submission</p>
        <h2 id="submit-title">Submit this examination?</h2>
        <p className="modal-copy">
          {answeredCount} answered and {unansweredCount} unanswered. The submission is scored immediately
          {offline ? " on this device" : " by the server"} and the score cannot be changed. Unanswered questions receive no
          credit.
        </p>
        {!online ? (
          <p className="modal-warn">The connection is down. Submitting now may fail; your answers will be kept for a retry.</p>
        ) : null}
        <div className="actions">
          <button type="button" className="primary" onClick={onConfirm} disabled={!online}>
            Submit now
          </button>
          <button type="button" className="ghost" onClick={onCancel}>
            Keep working
          </button>
        </div>
      </div>
    </div>
  );
}
