"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiGet, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { propertyCtaPrimary, propertyCtaSecondary } from "@/features/ui/propertyCtaStyles";

function formatDate(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function roleLabel(raw) {
  const r = String(raw ?? "").trim().toLowerCase();
  if (r === "admin") return "Admin";
  if (r === "seller") return "Seller";
  return "User";
}

export default function AdminUsersClient() {
  const router = useRouter();
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [users, setUsers] = useState([]);
  const [loadingById, setLoadingById] = useState({});
  const [actionErrorById, setActionErrorById] = useState({});
  const mountedRef = useRef(true);
  const successTimeoutRef = useRef(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (successTimeoutRef.current) window.clearTimeout(successTimeoutRef.current);
      successTimeoutRef.current = null;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");
    setSuccessMessage("");
    setUsers([]);

    apiGet("/api/profile", { signal: controller.signal })
      .then((profile) => {
        if (cancelled) return null;
        const role = profile?.user?.role != null ? String(profile.user.role).toLowerCase() : "";
        if (role !== "admin") {
          router.replace("/dashboard");
          return null;
        }
        return apiGet("/api/admin/users", { signal: controller.signal });
      })
      .then((data) => {
        if (cancelled || !data) return;
        const rows = Array.isArray(data.users) ? data.users : [];
        setUsers(rows);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setErrorMessage(getErrorMessage(err));
        setStatus("error");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [router]);

  const rows = useMemo(() => {
    return users.map((u) => ({
      id: u.id,
      name: String(u.name ?? "").trim() || "—",
      email: String(u.email ?? "").trim() || "—",
      phone: String(u.phone ?? "").trim() || "—",
      role: String(u.role ?? "").trim().toLowerCase(),
      roleLabel: roleLabel(u.role),
      active: Number(u.is_active) === 1,
      createdAt: formatDate(u.created_at),
    }));
  }, [users]);

  async function updateUserStatus(id, nextActive) {
    const uid = Number(id);
    if (!Number.isFinite(uid) || uid < 1) return;
    if (loadingById[uid]) return;
    setLoadingById((prev) => ({ ...prev, [uid]: true }));
    setActionErrorById((prev) => ({ ...prev, [uid]: "" }));
    setSuccessMessage("");
    if (successTimeoutRef.current) window.clearTimeout(successTimeoutRef.current);
    successTimeoutRef.current = null;

    try {
      await apiPut(`/api/admin/users/${uid}/status`, { is_active: nextActive ? 1 : 0 });
      if (!mountedRef.current) return;
      setUsers((prev) =>
        prev.map((u) => (Number(u.id) === uid ? { ...u, is_active: nextActive ? 1 : 0 } : u)),
      );
      setSuccessMessage(nextActive ? "User activated" : "User suspended");
      successTimeoutRef.current = window.setTimeout(() => {
        successTimeoutRef.current = null;
        if (!mountedRef.current) return;
        setSuccessMessage("");
      }, 2500);
    } catch (err) {
      if (err && err.name === "AbortError") return;
      if (!mountedRef.current) return;
      setActionErrorById((prev) => ({ ...prev, [uid]: getErrorMessage(err) }));
    } finally {
      setLoadingById((prev) => {
        if (!prev[uid]) return prev;
        const next = { ...prev };
        delete next[uid];
        return next;
      });
    }
  }

  if (status === "loading") {
    return <p className="text-[14px] font-medium text-[#64748B]">Fetching users...</p>;
  }
  if (status === "error") {
    return <p className="text-[14px] font-medium text-[#EF4444]">{errorMessage || "Failed to load"}</p>;
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Admin Users</h1>
          <p className="mt-1 text-[14px] text-[#64748B]">
            Suspend or activate accounts. Suspended users can’t use APIs even with an old token.
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.refresh()}
          className={`${propertyCtaSecondary} px-4 py-2 text-[13px]`}
        >
          Refresh
        </button>
      </div>

      {successMessage ? <p className="text-[13px] font-semibold text-emerald-700">{successMessage}</p> : null}

      <div className="space-y-3">
        {rows.map((u) => {
          const busy = Boolean(loadingById[u.id]);
          const err = String(actionErrorById[u.id] ?? "").trim();
          const isAdmin = u.role === "admin";
          return (
            <div
              key={u.id}
              className="rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-[0_6px_22px_rgba(15,23,42,0.06)] ring-1 ring-black/4 sm:flex sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate text-[16px] font-extrabold text-[#111827]">
                    {u.name} <span className="text-[#94A3B8]">#{u.id}</span>
                  </p>
                  <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8]">
                    {u.roleLabel}
                  </span>
                  <span
                    className={
                      u.active
                        ? "rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-100"
                        : "rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-800 ring-1 ring-rose-100"
                    }
                  >
                    {u.active ? "Active" : "Suspended"}
                  </span>
                </div>
                <p className="mt-1 truncate text-[13px] font-semibold text-[#475569]">{u.email}</p>
                <p className="mt-0.5 text-[12px] font-semibold text-[#94A3B8]">
                  Phone: {u.phone} • Joined: {u.createdAt || "—"}
                </p>
                {err ? <p className="mt-2 text-[12px] font-semibold text-[#EF4444]">{err}</p> : null}
                {isAdmin ? (
                  <p className="mt-2 text-[12px] font-semibold text-[#94A3B8]">Admin accounts can’t be suspended here.</p>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap gap-2 sm:mt-0 sm:flex-none sm:justify-end">
                <button
                  type="button"
                  disabled={busy || isAdmin || u.active}
                  onClick={() => updateUserStatus(u.id, true)}
                  className={`${propertyCtaPrimary} px-4 py-2 text-[13px] disabled:pointer-events-none disabled:opacity-60`}
                >
                  {busy && !u.active ? "Working..." : "Activate"}
                </button>
                <button
                  type="button"
                  disabled={busy || isAdmin || !u.active}
                  onClick={() => updateUserStatus(u.id, false)}
                  className={`${propertyCtaSecondary} px-4 py-2 text-[13px] disabled:pointer-events-none disabled:opacity-60`}
                >
                  {busy && u.active ? "Working..." : "Suspend"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

