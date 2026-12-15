const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

const getAuthHeaders = () => {
  const token = localStorage.getItem("token") || localStorage.getItem("access_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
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
  const res = await fetch(`${API_URL}/pledges/initiate`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({
      project_id: projectId,
      amount: Number(amount),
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
  const res = await fetch(`${API_URL}/pledges/${encodeURIComponent(reference)}/status/`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || data.error || "Unable to verify pledge status.");
  }
  return data;
};
