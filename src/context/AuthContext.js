"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

function readTokenFromStorage() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem("token");
    const token = raw != null ? String(raw).trim() : "";
    return token || null;
  } catch {
    return null;
  }
}

let tokenCache = null;
let logoutReasonCache = null; // e.g. "expired"
let hydrated = false;
const subs = new Set();
let lastSnapshot = null;
let isLoggingOut = false;

function reasonPriority(reason) {
  const r = reason != null ? String(reason).trim().toLowerCase() : "";
  if (!r) return 0;
  // Higher wins. Add new reasons here deliberately.
  if (r === "expired") return 3;
  if (r === "manual") return 2;
  return 1;
}

const SERVER_SNAPSHOT = Object.freeze({
  token: null,
  isAuthenticated: false,
  hydrated: false,
  logoutReason: null,
});

function emit() {
  for (const fn of subs) {
    try {
      fn();
    } catch {}
  }
}

function ensureHydrated() {
  if (hydrated) return;
  hydrated = true;
  tokenCache = readTokenFromStorage();
}

export function getAuthSnapshot() {
  ensureHydrated();
  // Update snapshot dependencies when adding new auth state fields.
  if (
    lastSnapshot &&
    lastSnapshot.token === tokenCache &&
    lastSnapshot.hydrated === hydrated &&
    lastSnapshot.logoutReason === logoutReasonCache
  ) {
    return lastSnapshot;
  }

  lastSnapshot = {
    token: tokenCache,
    isAuthenticated: !!tokenCache,
    hydrated,
    logoutReason: logoutReasonCache,
  };

  return lastSnapshot;
}

export function subscribeAuth(listener) {
  subs.add(listener);
  return () => subs.delete(listener);
}

export function getToken() {
  return getAuthSnapshot().token;
}

export function login(token) {
  ensureHydrated();
  const t = token != null ? String(token).trim() : "";
  if (!t) return;
  tokenCache = t;
  logoutReasonCache = null;
  lastSnapshot = null;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem("token", t);
    } catch {}
  }
  emit();
}

export function logout({ reason } = {}) {
  if (isLoggingOut) return;
  ensureHydrated();
  isLoggingOut = true;
  try {
    tokenCache = null;
    const prevReason = logoutReasonCache;
    const nextReason = reason ? String(reason) : null;
    // Resolve competing logout triggers deterministically.
    // If multiple reasons arrive, keep the higher-priority reason.
    logoutReasonCache =
      reasonPriority(nextReason) >= reasonPriority(prevReason) ? nextReason : prevReason;
    lastSnapshot = null;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem("token");
      } catch {}
    }
    emit();
  } finally {
    isLoggingOut = false;
  }
}

export function buildLoginUrl({ next, reason } = {}) {
  const qp = new URLSearchParams();
  if (reason) qp.set("reason", String(reason));
  if (next) qp.set("next", String(next));
  const qs = qp.toString();
  return `/login${qs ? `?${qs}` : ""}`;
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const snapshot = useSyncExternalStore(subscribeAuth, getAuthSnapshot, () => SERVER_SNAPSHOT);

  useEffect(() => {
    // Keep cache in sync across tabs without custom DOM events.
    function onStorage(e) {
      if (!e || e.key !== "token") return;
      ensureHydrated();
      tokenCache = readTokenFromStorage();
      if (tokenCache) logoutReasonCache = null;
      lastSnapshot = null;
      emit();
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const doLogin = useCallback((t) => login(t), []);
  const doLogout = useCallback((opts) => logout(opts), []);

  const value = useMemo(() => {
    return {
      token: snapshot.token,
      isAuthenticated: snapshot.isAuthenticated,
      hydrated: snapshot.hydrated,
      logoutReason: snapshot.logoutReason,
      login: doLogin,
      logout: doLogout,
    };
  }, [snapshot, doLogin, doLogout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

