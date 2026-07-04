import { useState } from "react";
import { API } from "../utils/api";

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!username.trim()) errs.username = "Please enter your username.";
    if (password.length < 8) errs.password = "Password must be at least 8 characters.";
    return errs;
  }

  async function handleSubmit() {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      localStorage.setItem("token", data.token);
      setSuccess(true);
      setTimeout(() => onLogin(), 600);
    } catch (err) {
      setErrors({ login: err.message || "Login failed. Please check your credentials." });
      setLoading(false);
    }
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", overflow: "hidden" }}>
      {/* Left Panel */}
      <div className="panel-left">
        <div className="deco-circle deco-circle-1" />
        <div className="deco-circle deco-circle-2" />
        <svg className="leaf-accent" viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 10 C60 10 10 60 10 120 C10 180 60 230 100 230 C140 230 190 180 190 120 C190 60 140 10 100 10 Z" fill="white"/>
          <path d="M100 10 L100 230" stroke="white" strokeWidth="1.5"/>
          <path d="M100 60 C75 60 50 80 40 100" stroke="white" strokeWidth="1"/>
          <path d="M100 90 C75 90 45 110 35 130" stroke="white" strokeWidth="1"/>
          <path d="M100 120 C80 120 55 135 45 155" stroke="white" strokeWidth="1"/>
          <path d="M100 60 C125 60 150 80 160 100" stroke="white" strokeWidth="1"/>
          <path d="M100 90 C125 90 155 110 165 130" stroke="white" strokeWidth="1"/>
          <path d="M100 120 C120 120 145 135 155 155" stroke="white" strokeWidth="1"/>
        </svg>
        <div className="brand-mark">
          <div className="logo-dot" />
          <div className="brand-name">La Aura</div>
        </div>
        <div className="panel-quote">
          <blockquote>"Where growth meets intention."</blockquote>
          <cite>Your journey begins here</cite>
        </div>
        <div className="panel-footer-left">
          <div className="step-dots">
            <span className="active" /><span /><span />
          </div>
          <p>Trusted by 24,000+ members</p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="panel-right">
        <div className="form-wrapper">
          <div className="form-heading">
            <p className="eyebrow">Welcome back</p>
            <h1>Sign in<br /><em style={{ color: "var(--muted)", fontStyle: "italic" }}>to continue</em></h1>
            <p>Enter your credentials to access your dashboard.</p>
          </div>

          {/* Username */}
          <div className="field-group">
            <label className="field-label" htmlFor="username">Username</label>
            <input
              className={`field-input${errors.username ? " error" : ""}`}
              type="text" id="username" placeholder="LaAurauser"
              value={username} onChange={e => { setUsername(e.target.value); setErrors(p => ({ ...p, username: "", login: "" })); }}
              autoComplete="username"
            />
            {errors.username && <p className="field-error">{errors.username}</p>}
          </div>

          {/* Password */}
          <div className="field-group">
            <div className="field-row">
              <label className="field-label" htmlFor="password" style={{ marginBottom: 0 }}>Password</label>
              <a href="#" className="forgot-link">Forgot password?</a>
            </div>
            <div className="password-wrapper" style={{ marginTop: "0.5rem" }}>
              <input
                className={`field-input${errors.password ? " error" : ""}`}
                type={showPw ? "text" : "password"} id="password" placeholder="••••••••"
                value={password} onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: "", login: "" })); }}
                autoComplete="current-password"
              />
              <button className="toggle-pw" type="button" onClick={() => setShowPw(v => !v)} aria-label="Toggle password">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {showPw ? (
                    <>
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </>
                  ) : (
                    <>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </>
                  )}
                </svg>
              </button>
            </div>
            {errors.password && <p className="field-error">{errors.password}</p>}
          </div>

          {/* Remember me */}
          <div className="remember-row">
            <div
              className={`custom-check${remember ? " checked" : ""}`}
              role="checkbox" aria-checked={remember} tabIndex={0}
              onClick={() => setRemember(v => !v)}
              onKeyDown={e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); setRemember(v => !v); } }}
            >
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="remember-label" onClick={() => setRemember(v => !v)}>Keep me signed in for 30 days</span>
          </div>

          {/* Submit */}
          <button className="btn-primary-forest" type="button" onClick={handleSubmit} disabled={loading || success}
            style={success ? { background: "#1d3a2e" } : {}}>
            {loading ? (
              <span className="spinner" />
            ) : success ? (
              <span className="btn-inner">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Signed In</span>
              </span>
            ) : (
              <span className="btn-inner">
                <span>Sign In</span>
                <svg className="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            )}
          </button>

          {errors.login && <p className="field-error" style={{ marginTop: "1rem", textAlign: "center" }}>{errors.login}</p>}

          <p className="bottom-note">
            By signing in you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
