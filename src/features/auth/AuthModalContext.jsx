"use client";

import { createContext, useContext } from "react";

export const AuthModalContext = createContext(null);

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (ctx == null) {
    throw new Error("useAuthModal must be used within AuthModalProvider");
  }
  return ctx;
}
