import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import PaymentNavbar from "../components/PaymentNavbar";
import MpesaFormStep from "../components/MpesaFormStep";
import WaitingStep from "../components/WaitingStep";
import SuccessStep from "../components/SuccessStep";
import FailedStep from "../components/FailedStep";
import { usePledgePolling } from "../hooks/usePledgePolling";
import {
  initiatePledge,
  normalizeKenyanPhone,
} from "../services/paymentService";
import "../payments.css";

export default function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const routeState = location.state || {};
  const project = {
    id: routeState.projectId || searchParams.get("projectId") || "1",
    title:
      routeState.projectTitle ||
      searchParams.get("title") ||
      "Community Library Van",
    image: routeState.projectImage || searchParams.get("image") || "",
  };
  const amount = Number(
    routeState.amount || searchParams.get("amount") || 1000,
  );

  const [step, setStep] = useState("form");
  const [phoneInput, setPhoneInput] = useState("");
  const [normalizedPhone, setNormalizedPhone] = useState("");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);

  const { formattedTime } = usePledgePolling({
    active: step === "waiting" && !isSimulated,
    reference,
    isSimulated,
    onSuccess: (data) => {
      if (data?.reference) setReference(data.reference);
      setStep("success");
    },
    onFailed: () => {
      setStep("failed");
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validPhone = normalizeKenyanPhone(phoneInput);
    if (!validPhone) {
      setError(
        "Enter a valid Kenyan M-Pesa number (e.g. +254 712 345 678 or 0712 345 678).",
      );
      return;
    }

    setNormalizedPhone(validPhone);
    setSubmitting(true);

    try {
      const data = await initiatePledge({
        projectId: project.id,
        amount,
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

  const handleBackToProject = () => {
    navigate(`/project-detail/${project.id}`);
  };

  const handleViewPledges = () => {
    navigate("/profile");
  };

  return (
    <div className="pay-page">
      <PaymentNavbar />

      <main className="pay-main">
        {step === "form" && (
          <MpesaFormStep
            project={project}
            amount={amount}
            phone={phoneInput}
            error={error}
            submitting={submitting}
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
            amount={amount}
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
            amount={amount}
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
      </main>
    </div>
  );
}
