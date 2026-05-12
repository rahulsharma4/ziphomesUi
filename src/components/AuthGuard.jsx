"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const { hydrated, isAuthenticated, logoutReason } = useAuth();
  const redirectedRef = useRef(false);

  useEffect(() => {
    if (!hydrated) return;
    if (isAuthenticated) {
      redirectedRef.current = false;
      return;
    }

    if (redirectedRef.current) return;
    redirectedRef.current = true;

    const loc = typeof window !== "undefined" ? window.location : null;
    if (loc && loc.pathname && loc.pathname.startsWith("/login")) return;
    const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "";

    router.replace(buildLoginUrl({ next, reason: logoutReason || undefined }));
  }, [hydrated, isAuthenticated, logoutReason, router]);

  if (!hydrated) return <p>Processing...</p>;
  if (!isAuthenticated) return <p>Redirecting to login...</p>;
  return children;
}

