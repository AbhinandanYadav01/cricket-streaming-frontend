import { createContext, useContext, useEffect, useRef, useState } from "react";
import { API_BASE_URL } from "../lib/api";
const ACCESS_TOKEN_KEY = "cricwave_access_token";
const USER_KEY = "cricwave_user";

const AuthContext = createContext(null);

function readStoredAuth() {
  if (typeof window === "undefined") {
    return {
      accessToken: "",
      user: null
    };
  }

  try {
    const accessToken = window.localStorage.getItem(ACCESS_TOKEN_KEY) || "";
    const rawUser = window.localStorage.getItem(USER_KEY);

    return {
      accessToken,
      user: rawUser ? JSON.parse(rawUser) : null
    };
  } catch {
    return {
      accessToken: "",
      user: null
    };
  }
}

function storeAuth(accessToken, user) {
  if (typeof window === "undefined") {
    return;
  }

  if (accessToken) {
    window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  } else {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  }

  if (user) {
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  } else {
    window.localStorage.removeItem(USER_KEY);
  }
}

export function AuthProvider({ children }) {
  const stored = readStoredAuth();
  const [user, setUser] = useState(stored.user);
  const [accessToken, setAccessToken] = useState(stored.accessToken);
  const [loading, setLoading] = useState(false);
  const [booting, setBooting] = useState(true);
  const refreshAttemptedRef = useRef(false);

  function applyAuth(nextAccessToken, nextUser) {
    setAccessToken(nextAccessToken || "");
    setUser(nextUser || null);
    storeAuth(nextAccessToken || "", nextUser || null);
  }

  async function request(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...options.headers
      },
      ...options
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const error = new Error(data.message || "Request failed");
      error.status = response.status;
      throw error;
    }

    return data;
  }

  async function refreshSession() {
    const data = await request("/api/auth/refresh", {
      method: "POST"
    });

    applyAuth(data.accessToken, data.user);
    return data;
  }

  async function fetchCurrentUser(tokenOverride) {
    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
      credentials: "include",
      headers: {
        ...(tokenOverride ? { Authorization: `Bearer ${tokenOverride}` } : {})
      }
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const error = new Error(data.message || "Unable to load user");
      error.status = response.status;
      throw error;
    }

    applyAuth(tokenOverride, data.user);
    return data.user;
  }

  async function register(payload) {
    setLoading(true);

    try {
      const data = await request("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(payload)
      });

      applyAuth(data.accessToken, data.user);
      return data;
    } finally {
      setLoading(false);
    }
  }

  async function login(payload) {
    setLoading(true);

    try {
      const data = await request("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(payload)
      });

      applyAuth(data.accessToken, data.user);
      return data;
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    setLoading(true);

    try {
      await request("/api/auth/logout", {
        method: "POST"
      });
    } finally {
      applyAuth("", null);
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      try {
        if (stored.accessToken) {
          await fetchCurrentUser(stored.accessToken);
          return;
        }

        if (!refreshAttemptedRef.current) {
          refreshAttemptedRef.current = true;
          await refreshSession();
        }
      } catch {
        if (!cancelled) {
          applyAuth("", null);
        }
      } finally {
        if (!cancelled) {
          setBooting(false);
        }
      }
    }

    bootstrap();

    return () => {
      cancelled = true;
    };
  }, []);

  const value = {
    user,
    accessToken,
    loading,
    booting,
    isAuthenticated: Boolean(user && accessToken),
    register,
    login,
    logout,
    refreshSession
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
