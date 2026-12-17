import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import PaymentNavbar from "../components/PaymentNavbar";
import MpesaFormStep from "../components/MpesaFormStep";
import WaitingStep from "../components/WaitingStep";
import SuccessStep from "../components/SuccessStep";
import FailedStep from "../components/FailedStep";
import { usePledgePolling } from "../hooks/usePledgePolling";
import {
  initiatePledge,
  normalizeKenyanPhone,
  sanitizeAmountInput,
  validateAmount,
} from "../services/paymentService";
import "../payments.css";

export default function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { projectId } = useParams();

  const routeState = location.state || {};
  const project = {
    id: projectId,
    title: routeState.projectTitle || "this project",
    image: routeState.projectImage || "",
  };

  const [step, setStep] = useState("form");
  const [amountInput, setAmountInput] = useState("");
  const [amountError, setAmountError] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [normalizedPhone, setNormalizedPhone] = useState("");
  const [paidAmount, setPaidAmount] = useState(0);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);

  const amountValue = validateAmount(amountInput).value;

  const { formattedTime } = usePledgePolling({
    active: step === "waiting" && !isSimulated,
    reference,
    isSimulated,
    onSuccess: (data) => {
      if (data?.reference) setReference(data.reference);
      setStep("success");
    },
    onFailed: () => setStep("failed"),
  });

  const handleAmountChange = (raw) => {
    setAmountInput(sanitizeAmountInput(raw));
    if (amountError) setAmountError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setAmountError("");

    const amountCheck = validateAmount(amountInput);
    if (amountCheck.error) {
      setAmountError(amountCheck.error);
      return;
    }

    const validPhone = normalizeKenyanPhone(phoneInput);
    if (!validPhone) {
      setError(
        "Enter a valid Kenyan M-Pesa number (e.g. +254 712 345 678 or 0712 345 678).",
      );
      return;
    }

    setNormalizedPhone(validPhone);
    setPaidAmount(amountCheck.value);
    setSubmitting(true);

    try {
      const data = await initiatePledge({
        projectId: project.id,
        amount: amountCheck.value,
        phone: validPhone,
      });

      if (data?.mpesa_dispatched === false) {
        setError(
          data.reason ||
            data.message ||
            "M-Pesa prompt could not be sent. Please try again.",
        );
        return;
      }

      setReference(data?.reference || "");
      setIsSimulated(false);
      setStep("waiting");
    } catch (err) {
      if (
        err instanceof TypeError ||
        /Failed to fetch|NetworkError/i.test(err?.message || "")
      ) {
        // Backend unreachable: preview mode so the UI can still be tested
        setReference("HRB-0042");
        setIsSimulated(true);
        setStep("waiting");
      } else {
        setError(err?.message || "Failed to initiate M-Pesa payment.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackToProject = () => navigate(`/project-detail/${project.id}`);
  const handleViewPledges = () => navigate("/profile");

  return (
    <div className="pay-page">
      <PaymentNavbar />

      <main className="pay-main">
        <div className="pay-column">
          {(step === "form" || step === "waiting") && (
            <Link
              to={`/project-detail/${encodeURIComponent(project.id)}`}
              className="pay-backlink"
            >
              ← Back to project
            </Link>
          )}

          {step === "form" && (
            <MpesaFormStep
              project={project}
              amountInput={amountInput}
              amountValue={amountValue}
              amountError={amountError}
              phone={phoneInput}
              error={error}
              submitting={submitting}
              onAmountChange={handleAmountChange}
              onPhoneChange={(val) => {
                setPhoneInput(val);
                if (error) setError("");
              }}
              onSubmit={handleSubmit}
            />
          )}

          {step === "waiting" && (
            <WaitingStep
              phone={normalizedPhone}
              amount={paidAmount}
              formattedTime={formattedTime}
              isSimulated={isSimulated}
              onCancel={() => setStep("failed")}
              onSimulateSuccess={() => setStep("success")}
              onSimulateFailed={() => setStep("failed")}
            />
          )}

          {step === "success" && (
            <SuccessStep
              project={project}
              amount={paidAmount}
              phone={normalizedPhone}
              reference={reference}
              onBackToProject={handleBackToProject}
              onViewPledges={handleViewPledges}
            />
          )}

          {step === "failed" && (
            <FailedStep
              onRetry={() => setStep("form")}
              onBackToProject={handleBackToProject}
            />
          )}
        </div>
      </main>
    </div>
  );
}