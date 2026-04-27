import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const initialLoginForm = {
  email: "",
  password: ""
};

const initialSignupForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: ""
};

function AuthModal({ isOpen, mode = "login", onClose }) {
  const { login, register, loading } = useAuth();
  const [activeMode, setActiveMode] = useState(mode);
  const [loginForm, setLoginForm] = useState(initialLoginForm);
  const [signupForm, setSignupForm] = useState(initialSignupForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setActiveMode(mode);
      setError("");
    }
  }, [isOpen, mode]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  async function handleLoginSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      await login(loginForm);
      setLoginForm(initialLoginForm);
      onClose();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function handleSignupSubmit(event) {
    event.preventDefault();
    setError("");

    if (signupForm.password !== signupForm.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await register({
        name: signupForm.name.trim(),
        email: signupForm.email.trim(),
        password: signupForm.password
      });

      setSignupForm(initialSignupForm);
      onClose();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <div className="auth-modal" role="dialog" aria-modal="true" aria-label="Account access">
      <button
        type="button"
        className="auth-modal__backdrop"
        aria-label="Close account modal"
        onClick={onClose}
      />
      <div className="auth-modal__panel">
        <div className="auth-modal__header">
          <div>
            <p className="section-label">CricWave account</p>
            <h2>{activeMode === "login" ? "Welcome back" : "Create your account"}</h2>
          </div>
          <button type="button" className="auth-modal__close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="auth-modal__switch">
          <button
            type="button"
            className={activeMode === "login" ? "is-active" : ""}
            onClick={() => {
              setActiveMode("login");
              setError("");
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={activeMode === "signup" ? "is-active" : ""}
            onClick={() => {
              setActiveMode("signup");
              setError("");
            }}
          >
            Sign up
          </button>
        </div>

        <p className="auth-modal__copy">
          Use your account to save sessions, sync devices, and access protected streaming tools.
        </p>

        {error ? <p className="auth-modal__error">{error}</p> : null}

        {activeMode === "login" ? (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <label className="auth-field">
              <span>Email address</span>
              <input
                type="email"
                value={loginForm.email}
                onChange={(event) =>
                  setLoginForm((current) => ({ ...current, email: event.target.value }))
                }
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="auth-field">
              <span>Password</span>
              <input
                type="password"
                value={loginForm.password}
                onChange={(event) =>
                  setLoginForm((current) => ({ ...current, password: event.target.value }))
                }
                placeholder="Enter your password"
                required
              />
            </label>
            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleSignupSubmit}>
            <label className="auth-field">
              <span>Full name</span>
              <input
                type="text"
                value={signupForm.name}
                onChange={(event) =>
                  setSignupForm((current) => ({ ...current, name: event.target.value }))
                }
                placeholder="Enter your name"
                required
              />
            </label>
            <label className="auth-field">
              <span>Email address</span>
              <input
                type="email"
                value={signupForm.email}
                onChange={(event) =>
                  setSignupForm((current) => ({ ...current, email: event.target.value }))
                }
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="auth-field">
              <span>Password</span>
              <input
                type="password"
                value={signupForm.password}
                onChange={(event) =>
                  setSignupForm((current) => ({ ...current, password: event.target.value }))
                }
                placeholder="Create a password"
                required
              />
            </label>
            <label className="auth-field">
              <span>Confirm password</span>
              <input
                type="password"
                value={signupForm.confirmPassword}
                onChange={(event) =>
                  setSignupForm((current) => ({
                    ...current,
                    confirmPassword: event.target.value
                  }))
                }
                placeholder="Repeat your password"
                required
              />
            </label>
            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AuthModal;
