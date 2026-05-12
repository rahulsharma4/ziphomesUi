/**
 * API client — base URL from NEXT_PUBLIC_API_URL (Express backend, e.g. http://localhost:6000)
 * Sends `Authorization: Bearer <token>` when `localStorage` has `token` (client only).
 */

import { getToken, logout } from "@/context/AuthContext";

async function safeParseBody(res) {
  if (res.status === 204) return null;
  const ct = res.headers && res.headers.get ? String(res.headers.get("content-type") || "") : "";
  const isJson = ct.toLowerCase().includes("application/json");
  if (isJson) return res.json().catch(() => ({}));
  return res.text().catch(() => "");
}

function makeAbortError(message) {
  try {
    return new DOMException(message || "Request aborted", "AbortError");
  } catch {
    const err = new Error(message || "Request aborted");
    err.name = "AbortError";
    return err;
  }
}

function getAuthHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function getBaseUrl() {
  const base = process.env.NEXT_PUBLIC_API_URL;
  return typeof base === "string" ? base.replace(/\/$/, "") : "";
}

/**
 * @param {string} path — e.g. /api/auth/login
 */
function apiUrl(path) {
  const p = path.startsWith("/") ? path : `/${path}`;
  const base = getBaseUrl();
  if (!base) {
    return p;
  }
  return `${base}${p}`;
}

function jsonHeaders() {
  return {
    "Content-Type": "application/json",
    ...getAuthHeaders(),
  };
}

function authHeaders() {
  return {
    ...getAuthHeaders(),
  };
}

function extractErrorMessage(json) {
  if (!json) return "Something went wrong";
  if (typeof json === "string") return json;
  if (typeof json.message === "string" && json.message) return json.message;
  if (typeof json.error === "string" && json.error) return json.error;
  if (json.error && typeof json.error.message === "string" && json.error.message) return json.error.message;
  if (Array.isArray(json.errors) && json.errors.length > 0) {
    const first = json.errors[0];
    if (first && typeof first.message === "string" && first.message) return first.message;
  }
  return "Something went wrong";
}

/**
 * @param {Response} res
 * @returns {Promise<*>}
 */
async function handleJsonResponse(res) {
  const body = await safeParseBody(res);

  // If server returns non-JSON on success, fail loudly (prevents silently hiding HTML/text).
  if (res.ok && typeof body === "string") {
    const trimmed = body.trim();
    if (trimmed !== "") {
      throw new Error("Unexpected response format");
    }
  }

  const json = body && typeof body === "object" ? body : {};

  if (!res.ok || json.success === false) {
    // Allow callers (login/register) to handle 401 normally (invalid credentials),
    // without forcing a global logout + "Session expired" UX.
    const skipLogoutOn401 = Boolean(res.__skipLogoutOn401);
    if (res.status === 401 && !skipLogoutOn401) {
      // Central 401 handling: logout and let UI layer redirect.
      logout({ reason: "expired" });
      // Treat as abort so UIs don't show multiple error banners during redirect.
      throw makeAbortError("Session expired");
    }
    throw new Error(extractErrorMessage(body));
  }

  if (json && typeof json === "object" && "data" in json) return json.data ?? null;
  return json;
}

/**
 * @param {string} path
 * @returns {Promise<*>}
 */
export async function apiGet(path, options) {
  const res = await fetch(apiUrl(path), {
    method: "GET",
    headers: authHeaders(),
    signal: options && options.signal ? options.signal : undefined,
  });
  // Attach non-standard flag used by handleJsonResponse
  res.__skipLogoutOn401 = Boolean(options && options.skipLogoutOn401);
  return handleJsonResponse(res);
}

/**
 * @param {string} path
 * @param {object} body
 * @returns {Promise<*>}
 */
export async function apiPost(path, body, options) {
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  const res = await fetch(apiUrl(path), {
    method: "POST",
    headers: isFormData ? authHeaders() : jsonHeaders(),
    body: isFormData ? body : JSON.stringify(body),
    signal: options && options.signal ? options.signal : undefined,
  });
  // Attach non-standard flag used by handleJsonResponse
  res.__skipLogoutOn401 = Boolean(options && options.skipLogoutOn401);
  return handleJsonResponse(res);
}

/**
 * @param {string} path
 * @param {object} body
 * @returns {Promise<*>}
 */
export async function apiPut(path, body, options) {
  const res = await fetch(apiUrl(path), {
    method: "PUT",
    headers: jsonHeaders(),
    body: JSON.stringify(body),
    signal: options && options.signal ? options.signal : undefined,
  });
  // Attach non-standard flag used by handleJsonResponse
  res.__skipLogoutOn401 = Boolean(options && options.skipLogoutOn401);
  return handleJsonResponse(res);
}

/**
 * @param {string} path
 * @returns {Promise<*>}
 */
export async function apiDelete(path, options) {
  const res = await fetch(apiUrl(path), {
    method: "DELETE",
    headers: authHeaders(),
    signal: options && options.signal ? options.signal : undefined,
  });
  // Attach non-standard flag used by handleJsonResponse
  res.__skipLogoutOn401 = Boolean(options && options.skipLogoutOn401);
  return handleJsonResponse(res);
}

export { getBaseUrl, apiUrl };
