const isProd = import.meta.env.MODE === "production";

// Same variables as your other client, so both always point at the same server
export const API_URL = (
  (isProd ? import.meta.env.VITE_ONLINE_API : import.meta.env.VITE_LOCAL_API) || ""
).replace(/\/$/, "");

export async function apiFetch(path, options = {}) {
  const { skipAuthRedirect = false, ...fetchOptions } = options;
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...fetchOptions.headers,
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { ...fetchOptions, headers });
  const data = await res.json().catch(() => null);

  if (res.status === 401 && !skipAuthRedirect) {
    localStorage.removeItem("token");
    if (window.location.pathname !== "/auth") window.location.href = "/auth";
    throw new Error("Session expired. Please sign in again.");
  }

  if (!res.ok) {
    // "detail" is what our Django backend sends
    throw new Error(data?.detail || data?.message || data?.error || `Request failed (${res.status})`);
  }
  return data;
}