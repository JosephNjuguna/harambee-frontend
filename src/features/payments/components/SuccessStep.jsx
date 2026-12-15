import { formatDisplayPhone } from "../services/paymentService";

export default function SuccessStep({
  project,
  amount,
  phone,
  reference,
  onBackToProject,
  onViewPledges,
}) {
  const formattedAmount = `KES ${Number(amount || 0).toLocaleString()}`;
  const displayPhone = formatDisplayPhone(phone);

  return (
    <div className="pay-card pay-card-centered">
      <div className="pay-status-icon pay-icon-success" aria-hidden="true">
        ✓
      </div>

      <h1 className="pay-title">Payment received</h1>

      <p className="pay-body-text">
        Thank you! You pledged {formattedAmount} to {project.title}.
      </p>

      <div className="pay-receipt">
        <div className="pay-receipt-row">
          <span>Amount</span>
          <strong>{formattedAmount}</strong>
        </div>
        <div className="pay-receipt-row">
          <span>Phone</span>
          <strong>{displayPhone}</strong>
        </div>
        <div className="pay-receipt-row">
          <span>Reference</span>
          <strong>{reference}</strong>
        </div>
      </div>

      <div className="pay-actions">
        <button type="button" className="pay-btn pay-btn-primary" onClick={onBackToProject}>
          Back to project
        </button>
        <button type="button" className="pay-btn pay-btn-outline" onClick={onViewPledges}>
          View my pledges
        </button>
      </div>
    </div>
  );
}
