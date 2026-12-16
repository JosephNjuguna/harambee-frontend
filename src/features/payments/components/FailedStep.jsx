export default function FailedStep({ onRetry, onBackToProject }) {
  return (
    <div className="pay-card pay-card-centered">
      <div className="pay-status-icon pay-icon-failed" aria-hidden="true">
        ✕
      </div>

      <h1 className="pay-title">Payment not completed</h1>

      <p className="pay-body-text">
        We did not get your M-Pesa confirmation, so no money was taken. This can happen if the
        prompt timed out, the PIN was wrong or the balance was too low.
      </p>

      <div className="pay-actions">
        <button type="button" className="pay-btn pay-btn-primary" onClick={onRetry}>
          Try again
        </button>
        <button type="button" className="pay-btn pay-btn-outline" onClick={onBackToProject}>
          Back to project
        </button>
      </div>
    </div>
  );
}
