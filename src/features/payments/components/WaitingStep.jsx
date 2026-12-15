import { formatDisplayPhone } from "../services/paymentService";

export default function WaitingStep({
  phone,
  amount,
  formattedTime,
  isSimulated,
  onCancel,
  onSimulateSuccess,
  onSimulateFailed,
}) {
  const formattedAmount = `KES ${Number(amount || 0).toLocaleString()}`;
  const displayPhone = formatDisplayPhone(phone);

  return (
    <div className="pay-card pay-card-centered">
      <span className="pay-badge">Step 2 of 2 · Waiting</span>

      <div className="pay-spinner" role="status" aria-label="Waiting for M-Pesa confirmation" />

      <h1 className="pay-title">Check your phone</h1>

      <p className="pay-body-text">
        We sent an M-Pesa prompt to <strong>{displayPhone}</strong>. Enter your PIN to pay{" "}
        <strong>{formattedAmount}</strong>.
      </p>

      <p className="pay-countdown">Waiting for confirmation · {formattedTime} left</p>
      <p className="pay-subtext">Please keep this page open.</p>

      <button type="button" className="pay-btn pay-btn-outline" onClick={onCancel}>
        Cancel
      </button>

      {isSimulated && (
        <div className="pay-demo-bar">
          <span>Preview mode (backend offline):</span>
          <button type="button" className="pay-demo-link" onClick={onSimulateSuccess}>
            Simulate Success
          </button>
          <button type="button" className="pay-demo-link pay-demo-danger" onClick={onSimulateFailed}>
            Simulate Failed
          </button>
        </div>
      )}
    </div>
  );
}
