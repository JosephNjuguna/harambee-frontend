import { useEffect, useState } from "react";

/**
 * Auto-dismissing success toast.
 * Usage: <PledgeSuccessToast show={showToast} onDone={() => setShowToast(false)} />
 */
export default function PledgeSuccessToast({
  show,
  message = "Pledge successful — thank you for your support!",
  duration = 5000,
  onDone,
}) {
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    if (!show) return;
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [show, duration, onDone]);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="fixed left-1/2 top-6 z-50 -translate-x-1/2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-lg"
    >
      {message}
    </div>
  );
}
