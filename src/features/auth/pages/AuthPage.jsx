import { useState } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const GREEN = "#0f7f5f";

// Only allow redirects to paths inside our own app
function safeRedirect(value) {
  if (value && value.startsWith("/") && !value.startsWith("//")) return value;
  return "/";
}

export default function AuthPage() {
  const { isAuthenticated, login, signup } = useAuth();
  const [searchParams] = useSearchParams();
  const redirectTo = safeRedirect(searchParams.get("redirect"));

  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  // Once login/signup succeeds, isAuthenticated flips and this sends them back
  if (isAuthenticated) return <Navigate to={redirectTo} replace />;

  function switchMode(next) {
    setMode(next);
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (isSignup && !name.trim()) return setError("Please enter your name.");
    if (!email.trim()) return setError("Please enter your email.");
    if (password.length < 8) {
      return setError("Password must be at least 8 characters.");
    }

    setLoading(true);
    try {
      if (isSignup) await signup(name.trim(), email.trim(), password);
      else await login(email.trim(), password);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div style={s.page}>
      <header style={s.header}>
        <span style={s.brand}>Harambee</span>
      </header>

      <main style={s.main}>
        <div style={s.card}>
          <span style={s.badge}>Sign in to support Community Library Van</span>
          <h1 style={s.title}>{isSignup ? "Create your account" : "Welcome back"}</h1>
          <p style={s.subtitle}>
            {isSignup ? "Join with your name, email and a password." : "Use your email and password."}
          </p>

          <div style={s.tabs}>
            <button type="button" onClick={() => switchMode("signin")} style={tabStyle(!isSignup)}>
              Sign in
            </button>
            <button type="button" onClick={() => switchMode("signup")} style={tabStyle(isSignup)}>
              Sign up
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {isSignup && (
              <>
                <label htmlFor="name" style={s.label}>Name</label>
                <input
                  id="name"
                  style={s.input}
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </>
            )}

            <label htmlFor="email" style={s.label}>Email</label>
            <input
              id="email"
              type="email"
              style={s.input}
              placeholder="you@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />

            <label htmlFor="password" style={s.label}>Password</label>
            <input
              id="password"
              type="password"
              style={s.input}
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isSignup ? "new-password" : "current-password"}
            />

            {error && (
              <p role="alert" style={s.error}>{error}</p>
            )}

            <button type="submit" disabled={loading} style={{ ...s.submit, opacity: loading ? 0.7 : 1 }}>
              {loading ? (isSignup ? "Creating account..." : "Signing in...") : isSignup ? "Create account" : "Sign in"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

function tabStyle(active) {
  return {
    background: "none",
    border: "none",
    borderBottom: `2px solid ${active ? GREEN : "transparent"}`,
    color: active ? GREEN : "#555",
    fontWeight: 600,
    fontSize: 14,
    padding: "8px 2px",
    marginRight: 16,
    cursor: "pointer",
  };
}

const s = {
  page: { minHeight: "100vh", background: "#f9faf3", fontFamily: "Inter, system-ui, sans-serif" },
  header: { background: "#fff", padding: "14px 36px", borderBottom: "1px solid #eee" },
  brand: { color: GREEN, fontWeight: 700, fontSize: 18 },
  main: { display: "flex", justifyContent: "center", padding: "36px 16px" },
  card: { background: "#fff", border: "1px solid #eee", borderRadius: 14, padding: 20, width: "100%", maxWidth: 300 },
  badge: { background: "#e3f1ec", color: "#0b5c44", fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 999 },
  title: { margin: "12px 0 2px", fontSize: 22, color: "#111" },
  subtitle: { margin: "0 0 14px", fontSize: 12, color: "#666" },
  tabs: { borderBottom: "1px solid #eee", marginBottom: 14 },
  label: { display: "block", fontSize: 11, fontWeight: 700, margin: "10px 0 4px", color: "#111" },
  input: { width: "100%", boxSizing: "border-box", padding: "9px 10px", border: "1px solid #d9d9d9", borderRadius: 8, fontSize: 12 },
  error: { background: "#fdecec", color: "#b42318", fontSize: 12, padding: "8px 10px", borderRadius: 8, margin: "12px 0 0" },
  submit: { width: "100%", marginTop: 16, padding: "10px", background: GREEN, color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" },
};
