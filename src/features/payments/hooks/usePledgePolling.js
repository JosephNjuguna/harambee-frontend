import { useEffect, useRef, useState } from "react";
import { fetchPledgeStatus } from "../services/paymentService";

const TIMEOUT_SECONDS = 180;
const POLL_INTERVAL_MS = 4000;

export const formatCountdown = (totalSeconds) => {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
};

export const usePledgePolling = ({ active, reference, isSimulated, onSuccess, onFailed }) => {
  const [secondsLeft, setSecondsLeft] = useState(TIMEOUT_SECONDS);
  const onSuccessRef = useRef(onSuccess);
  const onFailedRef = useRef(onFailed);

  onSuccessRef.current = onSuccess;
  onFailedRef.current = onFailed;

  useEffect(() => {
    if (!active) {
      setSecondsLeft(TIMEOUT_SECONDS);
      return;
    }

    setSecondsLeft(TIMEOUT_SECONDS);

    const countdownId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(countdownId);
          onFailedRef.current?.("timeout");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    let pollId = null;
    if (!isSimulated && reference) {
      const poll = async () => {
        try {
          const data = await fetchPledgeStatus(reference);
          if (data.status === "success") {
            clearInterval(countdownId);
            clearInterval(pollId);
            onSuccessRef.current?.(data);
          } else if (data.status === "failed" || data.status === "cancelled") {
            clearInterval(countdownId);
            clearInterval(pollId);
            onFailedRef.current?.(data.status);
          }
        } catch {
          // Keep polling until countdown completes if transient network error occurs
        }
      };

      poll();
      pollId = setInterval(poll, POLL_INTERVAL_MS);
    }

    return () => {
      clearInterval(countdownId);
      if (pollId) clearInterval(pollId);
    };
  }, [active, reference, isSimulated]);

  return {
    secondsLeft,
    formattedTime: formatCountdown(secondsLeft),
  };
};
