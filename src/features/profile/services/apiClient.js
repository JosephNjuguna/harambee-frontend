const isProd = import.meta.env.MODE === "production";

export const API_URL = (
  (isProd ? import.meta.env.VITE_ONLINE_API : import.meta.env.VITE_LOCAL_API) || ""
).replace(/\/$/, "");

// The app stores the bearer token in local storage after login.
const TOKEN_KEY = "token";
const getToken = () => localStorage.getItem(TOKEN_KEY);

export async function apiRequest(path, { method = "GET", body } = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    alert("error requesting from api")
  }
  if (!res.ok) {
    const message =
      (data && (data.detail || data.error || data.message)) ||
      `Request failed (${res.status})`;
    const err = new Error(message);
    err.errors = data?.errors; 
    throw err;
  }
  return data;
}