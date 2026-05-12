"use client";

import { useCallback, useMemo, useState } from "react";
import AuthModal from "./AuthModal";
import { AuthModalContext } from "./AuthModalContext";

export default function AuthModalProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("login");

  const openAuth = useCallback((next = "login") => {
    setMode(next === "signup" ? "signup" : "login");
    setOpen(true);
  }, []);

  const closeAuth = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({
      open,
      mode,
      setMode,
      openAuth,
      closeAuth,
    }),
    [open, mode, openAuth, closeAuth],
  );

  return (
    <AuthModalContext.Provider value={value}>
      {children}
      <AuthModal />
    </AuthModalContext.Provider>
  );
}
