const API_URL = import.meta.env.VITE_API_URL;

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
    if (window.location.pathname !== "/auth") {
      window.location.href = "/auth";
    }
    throw new Error("Session expired. Please sign in again.");
  }

  if (!res.ok) {
    throw new Error(data?.message || data?.error || "Something went wrong");
  }
  return data;
}
