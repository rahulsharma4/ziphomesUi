"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { useAuth } from "@/context/AuthContext";

const FavoritesContext = createContext(null);

async function fetchAllFavoriteIds(signal) {
  const limit = 50;
  const first = await apiGet(`/api/favorites?page=1&limit=${limit}`, { signal });
  const firstRows = Array.isArray(first.properties) ? first.properties : [];
  const totalPages = Number(first.totalPages) || 1;
  const tp = Number.isFinite(totalPages) && totalPages >= 1 ? totalPages : 1;

  const rows = [...firstRows];
  if (tp > 1) {
    const promises = [];
    for (let i = 2; i <= tp; i += 1) {
      promises.push(apiGet(`/api/favorites?page=${i}&limit=${limit}`, { signal }));
    }
    const rest = await Promise.all(promises);
    rows.push(...rest.flatMap((res) => (Array.isArray(res.properties) ? res.properties : [])));
  }

  const ids = [];
  for (const p of rows) {
    const id = Number(p && p.id);
    if (Number.isFinite(id) && id >= 1) ids.push(id);
  }
  return new Set(ids);
}

export function FavoritesProvider({ children }) {
  const { token, isAuthenticated, hydrated } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState(() => new Set());
  const [initialized, setInitialized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const syncSeqRef = useRef(0);
  const latestTokenRef = useRef(token);

  useEffect(() => {
    latestTokenRef.current = token;
  }, [token]);

  useEffect(() => {
    let cancelled = false;
    let controller = null;

    async function sync() {
      const seq = ++syncSeqRef.current;
      const tokenSnapshot = token;
      if (!hydrated || !isAuthenticated || !token) {
        setFavoriteIds(new Set());
        setInitialized(true);
        setLoading(false);
        setErrorMessage("");
        return;
      }

      setLoading(true);
      setErrorMessage("");
      setInitialized(false);
      if (controller) controller.abort();
      controller = new AbortController();
      try {
        const set = await fetchAllFavoriteIds(controller.signal);
        // Ignore outdated responses (login/logout or multiple triggers).
        if (!cancelled && seq === syncSeqRef.current && latestTokenRef.current === tokenSnapshot) {
          setFavoriteIds(set);
          setInitialized(true);
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
        if (!cancelled && seq === syncSeqRef.current) {
          setFavoriteIds(new Set());
          setInitialized(true);
          setErrorMessage(getErrorMessage(err));
        }
      } finally {
        if (!cancelled && seq === syncSeqRef.current) setLoading(false);
      }
    }

    sync();
    return () => {
      cancelled = true;
      if (controller) controller.abort();
    };
  }, [hydrated, isAuthenticated, token]);

  const value = useMemo(() => {
    function addFavoriteId(id) {
      const n = Number(id);
      if (!Number.isFinite(n) || n < 1) return;
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        next.add(n);
        return next;
      });
    }

    function removeFavoriteId(id) {
      const n = Number(id);
      if (!Number.isFinite(n) || n < 1) return;
      setFavoriteIds((prev) => {
        if (!prev.has(n)) return prev;
        const next = new Set(prev);
        next.delete(n);
        return next;
      });
    }

    return {
      favoriteIds,
      initialized,
      loading,
      errorMessage,
      addFavoriteId,
      removeFavoriteId,
    };
  }, [favoriteIds, initialized, loading, errorMessage]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }
  return ctx;
}

