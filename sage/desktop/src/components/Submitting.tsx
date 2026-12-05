export default function Submitting() {
  return (
    <main className="screen screen-center">
      <div className="callout">
        <p className="eyebrow">Submitting</p>
        <h1>Scoring on the server…</h1>
        <p className="lead">
          The examination service is validating the submission and calculating the score. Keep the application open.
        </p>
        <div className="spinner" aria-hidden="true" />
      </div>
    </main>
  );
}
