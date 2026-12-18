const isProd = import.meta.env.MODE === "production";

// Same base URL logic as the rest of the app
const API_URL = (
  (isProd ? import.meta.env.VITE_ONLINE_API : import.meta.env.VITE_LOCAL_API) ||
  "http://127.0.0.1:8000"
).replace(/\/$/, "");

// Change this one line if your backend route is different
const INITIATE_PATH = "/api/payments/initiate";

export const MIN_AMOUNT = 1;
export const MAX_AMOUNT = 250000;

const getAuthHeaders = () => {
  const token = localStorage.getItem("token") || localStorage.getItem("access_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

/** Keep digits only: removes -, +, e, E, ".", spaces, letters, and leading zeros. */
export const sanitizeAmountInput = (raw) =>
  String(raw ?? "").replace(/\D/g, "").replace(/^0+/, "").slice(0, 7);

/** Returns { value, error }. value is a whole number of KES when valid. */
export const validateAmount = (raw) => {
  const cleaned = sanitizeAmountInput(raw);
  if (!cleaned) return { value: null, error: "Enter the amount you want to pledge." };

  const value = Number(cleaned);
  if (!Number.isInteger(value) || value < MIN_AMOUNT) {
    return { value: null, error: `The minimum pledge is KES ${MIN_AMOUNT}.` };
  }
  if (value > MAX_AMOUNT) {
    return {
      value: null,
      error: `The maximum per M-Pesa payment is KES ${MAX_AMOUNT.toLocaleString("en-KE")}.`,
    };
  }
  return { value, error: "" };
};

export const normalizeKenyanPhone = (raw) => {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("254") && digits.length === 12) return `+${digits}`;
  if (digits.startsWith("0") && digits.length === 10) return `+254${digits.slice(1)}`;
  if ((digits.startsWith("7") || digits.startsWith("1")) && digits.length === 9) {
    return `+254${digits}`;
  }
  return null;
};

export const formatDisplayPhone = (normalized) => {
  const digits = String(normalized || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("254")) {
    return `+254 ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9, 12)}`;
  }
  return normalized || "";
};

export const initiatePledge = async ({ projectId, amount, phone }) => {
  const check = validateAmount(amount);
  if (check.error) throw new Error(check.error); // last line of defence

  const res = await fetch(`${API_URL}${INITIATE_PATH}`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({
      project_id: projectId,
      amount: check.value,
      phone,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || data.error || data.message || "Failed to initiate M-Pesa payment.");
  }
  return data;
};

export const fetchPledgeStatus = async (reference) => {
  const res = await fetch(`${API_URL}/api/payments/pledges/${encodeURIComponent(reference)}/status/`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || data.error || "Unable to verify pledge status.");
  }
  return data;
};