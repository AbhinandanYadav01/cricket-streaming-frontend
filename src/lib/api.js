function normalizeBaseUrl(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return "";
  return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed;
}

function normalizePath(value) {
  const raw = String(value || "").trim();
  if (!raw) return "/";
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  return raw.startsWith("/") ? raw : `/${raw}`;
}

export function getApiBaseUrl() {
  const envBase = normalizeBaseUrl(import.meta.env.VITE_API_BASE_URL);
  if (envBase) return envBase;

  if (typeof window !== "undefined") {
    return window.location.origin;
  }

  return "";
}

export const API_BASE_URL = getApiBaseUrl();

export async function apiRequest(path, options = {}) {
  const controller = new AbortController();
  const { timeoutMs: timeoutMsRaw, headers: headersRaw, ...fetchOptions } = options;
  const timeoutMs = Number(timeoutMsRaw) || 15000;
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const headers = {
    "Content-Type": "application/json",
    ...(headersRaw || {}),
  };

  const url = `${API_BASE_URL}${normalizePath(path)}`;

  let response;
  try {
    response = await fetch(url, {
      credentials: "include",
      headers,
      signal: controller.signal,
      ...fetchOptions,
    });
  } catch (error) {
    const friendly = new Error("Unable to reach API. Check that the backend is running.");
    friendly.cause = error;
    throw friendly;
  } finally {
    clearTimeout(timeout);
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data?.message ||
      `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}
