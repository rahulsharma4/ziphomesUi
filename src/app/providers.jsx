"use client";

import { useEffect, useRef } from "react";
import AuthModalProvider from "@/features/auth/AuthModalProvider";
import { FavoritesProvider } from "@/features/favorites/FavoritesContext";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { apiGet } from "@/lib/api";

function AuthHealthCheck({ children }) {
  const { token, hydrated } = useAuth();
  const checkedRef = useRef(null);

  useEffect(() => {
    if (!hydrated || !token) return;
    if (checkedRef.current === token) return;
    checkedRef.current = token;
    const controller = new AbortController();
    apiGet("/api/profile", { signal: controller.signal }).catch((err) => {
      if (controller.signal.aborted) return;
      if (err && err.name === "AbortError") return;
      // Only the centralized 401 handler should log out; ignore other failures (network/5xx).
    });
    return () => controller.abort();
  }, [hydrated, token]);

  return children;
}

export function AppProviders({ children }) {
  return (
    <AuthProvider>
      <AuthHealthCheck>
        <AuthModalProvider>
          <FavoritesProvider>{children}</FavoritesProvider>
        </AuthModalProvider>
      </AuthHealthCheck>
    </AuthProvider>
  );
}
