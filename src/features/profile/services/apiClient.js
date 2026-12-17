const isProd = import.meta.env.MODE === "production";

export const API_URL = (
  (isProd ? import.meta.env.VITE_ONLINE_API : import.meta.env.VITE_LOCAL_API) || ""
).replace(/\/$/, "");

// The app stores the bearer token in local storage after login.
const TOKEN_KEY = "token";
const getToken = () => localStorage.getItem(TOKEN_KEY);

// ===== TEST-AUTH START (delete this whole block when bearer tokens work) =====
const TEST_EMAIL_KEY = "testEmail";
const DEFAULT_TEST_EMAIL = import.meta.env.VITE_TEST_EMAIL || "amina.wanjiru@example.com";
const getTestHeaders = () => {
  if (isProd) return {};
  const email = localStorage.getItem(TEST_EMAIL_KEY) || DEFAULT_TEST_EMAIL;
  const name = localStorage.getItem("testName");
  return { "X-User-Email": email, ...(name ? { "X-User-Name": name } : {}) };
};
// ===== TEST-AUTH END =====

export async function apiRequest(path, { method = "GET", body } = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...getTestHeaders(), // TEST-AUTH (delete this line)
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
    err.errors = data?.errors; // FIX 3: keep per-field messages, e.g. { name: "..." }
    throw err;
  }
  return data;
}

// FIX 2: removed getProfile / getPledgedProjects from this file.
// They returned the RAW backend data (name, goalAmount...) and the hook used them by mistake.
// The correct versions (which convert the data for the cards) live in projectService.js.
