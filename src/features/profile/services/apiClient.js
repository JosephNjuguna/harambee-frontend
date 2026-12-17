const isProd = import.meta.env.MODE === "production";

export const API_URL = (
  (isProd ? import.meta.env.VITE_ONLINE_API : import.meta.env.VITE_LOCAL_API) || ""
).replace(/\/$/, "");

const TOKEN_KEY = "token";
const getToken = () => localStorage.getItem(TOKEN_KEY);

export async function apiRequest(path, { method = "GET", body } = {}) {
  const token = getToken();
  const headers = {
    ...(body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Network error: could not reach the server.");
  }

  // Tolerate empty or non-JSON bodies without alerting.
  const data = await res.json().catch(() => null);

  if (res.status === 401) {
    localStorage.removeItem(TOKEN_KEY);
    window.dispatchEvent(new Event("auth:logout")); // or redirect to /login
  }

  if (!res.ok) {
    const err = new Error(
      data?.detail || data?.error || data?.message || `Request failed (${res.status})`
    );
    err.status = res.status;
    err.errors = data?.errors;
    throw err;
  }
  return data;
}