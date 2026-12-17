import { MAX_AMOUNT } from "../services/paymentService";

const BLOCKED_KEYS = ["e", "E", "+", "-", "."];
const QUICK_AMOUNTS = [100, 500, 1000, 5000];

export default function MpesaFormStep({
  project,
  amountInput,
  amountValue,
  amountError,
  phone,
  error,
  submitting,
  onAmountChange,
  onPhoneChange,
  onSubmit,
}) {
  const payLabel = amountValue
    ? `Pay KES ${amountValue.toLocaleString("en-KE")}`
    : "Enter an amount to continue";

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
          <div className="pay-project-amount">
            {amountValue
              ? `Your pledge: KES ${amountValue.toLocaleString("en-KE")}`
              : "Choose how much you want to pledge"}
          </div>
        </div>
      </div>

      <form onSubmit={onSubmit} className="pay-form" noValidate>
        <div className="pay-field">
          <label htmlFor="pledge-amount" className="pay-label">
            Amount (KES)
          </label>
          <input
            id="pledge-amount"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            className={`pay-input ${amountError ? "pay-input-error" : ""}`}
            placeholder="e.g. 1000"
            value={amountInput}
            maxLength={String(MAX_AMOUNT).length}
            onChange={(e) => onAmountChange(e.target.value)}
            onKeyDown={(e) => {
              if (BLOCKED_KEYS.includes(e.key)) e.preventDefault();
            }}
            disabled={submitting}
            autoComplete="off"
          />
          <div className="pay-chips">
            {QUICK_AMOUNTS.map((value) => (
              <button
                key={value}
                type="button"
                className={`pay-chip ${amountValue === value ? "pay-chip-active" : ""}`}
                onClick={() => onAmountChange(String(value))}
                disabled={submitting}
              >
                {value.toLocaleString("en-KE")}
              </button>
            ))}
          </div>
          {amountError && <p className="pay-error-text">{amountError}</p>}
        </div>

        <div className="pay-field">
          <label htmlFor="mpesa-phone" className="pay-label">
            M-Pesa phone number
          </label>
          <input
            id="mpesa-phone"
            type="tel"
            className={`pay-input ${error ? "pay-input-error" : ""}`}
            placeholder="0712 345 678"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            disabled={submitting}
            autoComplete="tel"
          />
          {error && <p className="pay-error-text">{error}</p>}
          <p className="pay-helper-text">
            We'll send an M-Pesa prompt to this number. Enter your PIN on your phone to confirm.
          </p>
        </div>

        <button
          type="submit"
          className="pay-btn pay-btn-primary pay-btn-full"
          disabled={submitting || !amountValue}
        >
          {submitting ? "Sending M-Pesa prompt..." : payLabel}
        </button>
      </form>
    </div>
  );
}