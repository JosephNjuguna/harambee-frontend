export default function MpesaFormStep({
  project,
  amount,
  phone,
  error,
  submitting,
  onPhoneChange,
  onSubmit,
}) {
  const formattedAmount = `KES ${Number(amount || 0).toLocaleString()}`;

  return (
    <div className="pay-card">
      <h1 className="pay-title">Pay with M-Pesa</h1>

      <div className="pay-project-box">
        {project.image ? (
          <img src={project.image} alt={project.title} className="pay-project-thumb" />
        ) : (
          <div className="pay-project-thumb pay-project-placeholder">Image</div>
        )}
        <div className="pay-project-meta">
          <div className="pay-project-name">{project.title}</div>
          <div className="pay-project-amount">Your pledge: {formattedAmount}</div>
        </div>
      </div>

      <form onSubmit={onSubmit} className="pay-form" noValidate>
        <label htmlFor="mpesa-phone" className="pay-label">
          M-Pesa phone number
        </label>
        <input
          id="mpesa-phone"
          type="tel"
          className={`pay-input ${error ? "pay-input-error" : ""}`}
          placeholder="+254 712 345 678"
          value={phone}
          onChange={(e) => onPhoneChange(e.target.value)}
          disabled={submitting}
          autoComplete="tel"
        />

        {error && <p className="pay-error-text">{error}</p>}

        <p className="pay-helper-text">
          We will send an M-Pesa prompt to this number. Enter your PIN on your phone to confirm.
        </p>

        <button type="submit" className="pay-btn pay-btn-primary pay-btn-full" disabled={submitting}>
          {submitting ? "Sending M-Pesa prompt..." : `Pay ${formattedAmount}`}
        </button>
      </form>
    </div>
  );
}
