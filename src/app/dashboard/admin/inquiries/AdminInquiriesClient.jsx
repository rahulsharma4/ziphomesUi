"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiGet, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function statusStyle(status) {
  const s = String(status ?? "").toLowerCase();
  if (s === "contacted") return "bg-emerald-50 text-emerald-800 ring-emerald-100";
  if (s === "closed") return "bg-slate-100 text-slate-800 ring-slate-200";
  return "bg-amber-50 text-amber-900 ring-amber-100";
}

function formatDate(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function formatPriceInr(price) {
  const n = Number(price);
  if (!Number.isFinite(n)) return "";
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

function formatType(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

function statusLabel(status) {
  const s = String(status ?? "").toLowerCase();
  if (s === "contacted") return "Contacted";
  if (s === "closed") return "Closed";
  return "New";
}

function formatMessagePreview(raw) {
  const msg = String(raw ?? "").trim();
  if (!msg) return "No message provided";
  if (msg.length <= 120) return msg;
  return `${msg.slice(0, 120)}...`;
}

function isWithinLast48Hours(raw) {
  const d = new Date(raw);
  const t = d.getTime();
  if (Number.isNaN(t)) return false;
  return Date.now() - t <= 48 * 60 * 60 * 1000;
}

function formatRelativeTime(raw) {
  const d = new Date(raw);
  const t = d.getTime();
  if (Number.isNaN(t)) return "";
  const diffMs = Date.now() - t;
  if (diffMs < 0) return "Just now";
  const mins = Math.floor(diffMs / (60 * 1000));
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  if (hours < 48) return "Yesterday";
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function AdminInquiriesClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const statusParam = searchParams.get("status");
  const statusQuery = statusParam != null && String(statusParam).trim() !== "" ? String(statusParam).trim() : null;

  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [rows, setRows] = useState([]);
  const [loadingById, setLoadingById] = useState({});
  const [actionErrorById, setActionErrorById] = useState({});
  const [lastAttemptById, setLastAttemptById] = useState({});
  const [updatedById, setUpdatedById] = useState({});
  const [failureCount, setFailureCount] = useState(0);
  const [nowTick, setNowTick] = useState(0);
  const updatedTimeoutsRef = useRef({});
  const inFlightRef = useRef(new Set());
  const optimisticBackupRef = useRef({});
  const mountedRef = useRef(true);
  const actionControllersRef = useRef({});

  useEffect(() => {
    mountedRef.current = true;
    const id = window.setInterval(() => setNowTick((x) => x + 1), 60 * 1000);
    return () => {
      mountedRef.current = false;
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    const ids = new Set(rows.map((r) => Number(r && r.id)).filter((n) => Number.isFinite(n)));

    function pruneStateMap(setter) {
      setter((prev) => {
        const keys = Object.keys(prev);
        if (keys.length === 0) return prev;
        let changed = false;
        const next = { ...prev };
        for (const k of keys) {
          const id = Number(k);
          if (!ids.has(id)) {
            delete next[k];
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    }

    pruneStateMap(setLoadingById);
    pruneStateMap(setLastAttemptById);
    pruneStateMap(setActionErrorById);
    pruneStateMap(setUpdatedById);

    // Prune refs/timeouts for removed rows.
    const timeouts = updatedTimeoutsRef.current;
    for (const k of Object.keys(timeouts)) {
      const id = Number(k);
      if (!ids.has(id)) clearUpdatedTimeout(id);
    }
    for (const k of Object.keys(optimisticBackupRef.current)) {
      const id = Number(k);
      if (!ids.has(id)) delete optimisticBackupRef.current[id];
    }
    for (const id of Array.from(inFlightRef.current)) {
      if (!ids.has(id)) inFlightRef.current.delete(id);
    }
    for (const k of Object.keys(actionControllersRef.current)) {
      const id = Number(k);
      if (!ids.has(id)) {
        try {
          actionControllersRef.current[k].abort();
        } catch {}
        delete actionControllersRef.current[k];
      }
    }
  }, [rows]);

  useEffect(() => {
    return () => {
      const timeouts = updatedTimeoutsRef.current;
      for (const k of Object.keys(timeouts)) {
        window.clearTimeout(timeouts[k]);
      }
      updatedTimeoutsRef.current = {};

      const controllers = actionControllersRef.current;
      for (const k of Object.keys(controllers)) {
        try {
          controllers[k].abort();
        } catch {}
      }
      actionControllersRef.current = {};

      inFlightRef.current = new Set();
    };
  }, []);

  function clearUpdatedTimeout(id) {
    const existing = updatedTimeoutsRef.current[id];
    if (existing) window.clearTimeout(existing);
    delete updatedTimeoutsRef.current[id];
  }

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");
    setRows([]);
    setFailureCount(0);

    apiGet("/api/profile", { signal: controller.signal })
      .then((profile) => {
        if (cancelled) return null;
        const role = profile?.user?.role != null ? String(profile.user.role).toLowerCase() : "";
        if (role !== "admin") {
          router.replace("/dashboard");
          return null;
        }
        const qs = statusQuery ? `?status=${encodeURIComponent(statusQuery)}` : "";
        return apiGet(`/api/admin/inquiries${qs}`, { signal: controller.signal });
      })
      .then((data) => {
        if (cancelled || !data) return;
        const list = Array.isArray(data.inquiries) ? data.inquiries : [];
        setRows(list);
        setStatus("success");
        setFailureCount(0);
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
  }, [router, statusQuery]);

  const viewRows = useMemo(() => {
    const mapped = rows.map((r) => {
      const status = String(r.status ?? "pending").toLowerCase();
      const leadId = Number(r.user_id) || String(r.user_id ?? "").trim() || "—";
      const city = String(r.city ?? "").trim();
      const type = formatType(r.type);
      const price = formatPriceInr(r.price);
      const contextParts = [city, type, price].filter(Boolean);
      const propertyContext = contextParts.length > 0 ? contextParts.join(" · ") : "Details unavailable";
      const assignedAdminId = r.assigned_admin_user_id != null ? Number(r.assigned_admin_user_id) : null;
      return {
        id: r.id,
        title: String(r.title ?? "").trim() || "Unknown property",
        propertyContext,
        leadLabel: `Lead ID: ${leadId}`,
        message: `"${formatMessagePreview(r.message)}"`,
        createdAt: formatDate(r.created_at),
        relativeTime: formatRelativeTime(r.created_at),
        createdAtRaw: r.created_at,
        isNewLead: status === "pending" && isWithinLast48Hours(r.created_at),
        status,
        assignedAdminId,
      };
    });

    const order = { pending: 0, contacted: 1, closed: 2 };
    mapped.sort((a, b) => {
      const ao = order[a.status] ?? 99;
      const bo = order[b.status] ?? 99;
      if (ao !== bo) return ao - bo;
      const at = new Date(a.createdAtRaw).getTime();
      const bt = new Date(b.createdAtRaw).getTime();
      if (!Number.isNaN(at) && !Number.isNaN(bt) && at !== bt) return bt - at;
      return Number(b.id) - Number(a.id);
    });

    return mapped;
  }, [rows, nowTick]);

  async function updateInquiryStatus(id, nextStatus) {
    const iid = Number(id);
    if (!Number.isFinite(iid) || iid < 1) return;
    if (inFlightRef.current.has(iid)) return;

    const next = String(nextStatus).toLowerCase();
    if (next !== "contacted" && next !== "closed") return;

    inFlightRef.current.add(iid);
    setLoadingById((prev) => ({ ...prev, [iid]: true }));
    setActionErrorById((prev) => ({ ...prev, [iid]: "" }));
    setLastAttemptById((prev) => ({ ...prev, [iid]: next }));

    if (actionControllersRef.current[iid]) {
      try {
        actionControllersRef.current[iid].abort();
      } catch {}
    }
    actionControllersRef.current[iid] = new AbortController();

    // Optimistic UI: update immediately, and keep a backup for revert.
    setRows((prev) => {
      const index = prev.findIndex((x) => Number(x.id) === iid);
      const current = index >= 0 ? prev[index] : null;
      if (!current) return prev;
      optimisticBackupRef.current[iid] = { row: current, index };

      // If this page is filtered, drop the row when it no longer matches the filter.
      if (statusQuery && String(statusQuery).toLowerCase() !== next) {
        return prev.filter((x) => Number(x.id) !== iid);
      }

      return prev.map((x) => (Number(x.id) === iid ? { ...x, status: next } : x));
    });
    try {
      await apiPut(
        `/api/admin/inquiries/${iid}`,
        { status: next },
        { signal: actionControllersRef.current[iid].signal },
      );
      if (!mountedRef.current) return;

      setRows((prev) => {
        // If this page is filtered, drop the row when it no longer matches the filter.
        if (statusQuery && String(statusQuery).toLowerCase() !== next) {
          return prev.filter((x) => Number(x.id) !== iid);
        }
        return prev.map((x) => (Number(x.id) === iid ? { ...x, status: next } : x));
      });

      setUpdatedById((prev) => ({ ...prev, [iid]: true }));
      clearUpdatedTimeout(iid);
      updatedTimeoutsRef.current[iid] = window.setTimeout(() => {
        clearUpdatedTimeout(iid);
        setUpdatedById((prev) => {
          if (!prev[iid]) return prev;
          const nextMap = { ...prev };
          delete nextMap[iid];
          return nextMap;
        });
      }, 2000);

      // Success cleanup: last attempt/error/backup can be discarded.
      setLastAttemptById((prev) => {
        if (!prev[iid]) return prev;
        const nextMap = { ...prev };
        delete nextMap[iid];
        return nextMap;
      });
      setActionErrorById((prev) => {
        if (!prev[iid]) return prev;
        const nextMap = { ...prev };
        delete nextMap[iid];
        return nextMap;
      });
      delete optimisticBackupRef.current[iid];
      setFailureCount(0);
    } catch (err) {
      if (err && err.name === "AbortError") return;
      if (!mountedRef.current) return;
      const msg = getErrorMessage(err);
      setActionErrorById((prev) => ({ ...prev, [iid]: msg }));
      setFailureCount((c) => c + 1);

      // Revert optimistic change on failure.
      setRows((prev) => {
        const backup = optimisticBackupRef.current[iid];
        if (!backup || !backup.row) return prev;
        const existingIndex = prev.findIndex((x) => Number(x.id) === iid);
        delete optimisticBackupRef.current[iid];
        if (existingIndex >= 0) {
          const next = prev.slice();
          next[existingIndex] = backup.row;
          return next;
        }
        const idx = Number.isFinite(Number(backup.index)) ? Number(backup.index) : 0;
        const insertAt = Math.min(Math.max(0, idx), prev.length);
        // Insert without duplicating any same-id row (defensive).
        const without = prev.filter((x) => Number(x.id) !== iid);
        const insertAt2 = Math.min(Math.max(0, insertAt), without.length);
        return [...without.slice(0, insertAt2), backup.row, ...without.slice(insertAt2)];
      });
    } finally {
      inFlightRef.current.delete(iid);
      if (actionControllersRef.current[iid]) delete actionControllersRef.current[iid];
      setLoadingById((prev) => {
        if (!prev[iid]) return prev;
        const nextMap = { ...prev };
        delete nextMap[iid];
        return nextMap;
      });
    }
  }

  async function setAssignment(id, nextAssignedAdminId) {
    const iid = Number(id);
    if (!Number.isFinite(iid) || iid < 1) return;
    if (inFlightRef.current.has(iid)) return;

    inFlightRef.current.add(iid);
    setLoadingById((p) => ({ ...p, [iid]: true }));
    setActionErrorById((p) => ({ ...p, [iid]: "" }));

    try {
      await apiPut(`/api/admin/inquiries/${iid}/assign`, {
        assigned_admin_user_id: nextAssignedAdminId == null ? null : Number(nextAssignedAdminId),
      });
      setRows((prev) =>
        prev.map((x) =>
          Number(x.id) === iid
            ? {
                ...x,
                assigned_admin_user_id: nextAssignedAdminId == null ? null : Number(nextAssignedAdminId),
                assigned_at: new Date().toISOString(),
              }
            : x,
        ),
      );
      setUpdatedById((p) => ({ ...p, [iid]: true }));
      clearUpdatedTimeout(iid);
      updatedTimeoutsRef.current[iid] = window.setTimeout(() => {
        if (!mountedRef.current) return;
        setUpdatedById((p) => {
          if (!p[iid]) return p;
          const n = { ...p };
          delete n[iid];
          return n;
        });
      }, 1200);
    } catch (err) {
      setActionErrorById((p) => ({ ...p, [iid]: getErrorMessage(err) }));
      setFailureCount((c) => c + 1);
    } finally {
      inFlightRef.current.delete(iid);
      setLoadingById((prev) => {
        if (!prev[iid]) return prev;
        const nextMap = { ...prev };
        delete nextMap[iid];
        return nextMap;
      });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Admin Inquiries</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">All inquiries (admin only).</p>
      </div>

      {failureCount >= 2 ? (
        <p className="text-[14px] font-medium text-[#EF4444]">
          Multiple updates failed. Please check your connection and try again.
        </p>
      ) : null}

      {status === "loading" ? (
        <p className="text-[14px] font-medium text-[#64748B]">Fetching data...</p>
      ) : status === "error" ? (
        <p className="text-[14px] font-medium text-[#EF4444]">{errorMessage}</p>
      ) : viewRows.length === 0 ? (
        <p className="text-[14px] font-medium text-[#64748B]">
          {statusQuery ? "No inquiries match this filter." : "No inquiries yet."}
        </p>
      ) : (
        <ul className="space-y-3">
          {viewRows.map((row) => (
            <li
              key={row.id}
              className="rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-[0_6px_22px_rgba(15,23,42,0.06)] ring-1 ring-black/4 sm:flex sm:items-start sm:justify-between sm:gap-4"
            >
              <div className="min-w-0">
                <p
                  className={`text-[16px] leading-snug ${
                    row.status === "closed" ? "text-[#64748B]" : "text-[#111827]"
                  } ${row.status === "pending" ? "font-extrabold" : "font-bold"} ${
                    row.status === "closed" ? "opacity-80" : ""
                  }`}
                >
                  {row.title}
                </p>
                <p className="mt-1 text-[13px] font-medium text-[#64748B]">{row.propertyContext}</p>
                <p className="mt-1 text-[13px] font-medium text-[#64748B]">
                  {row.leadLabel} · {row.relativeTime || row.createdAt}
                </p>
                <p
                  className="mt-2 whitespace-pre-wrap text-[14px] text-[#374151] line-clamp-2"
                >
                  {row.message}
                </p>
                {actionErrorById[row.id] ? (
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <p className="text-[13px] font-medium text-[#EF4444]">{actionErrorById[row.id]}</p>
                    {lastAttemptById[row.id] ? (
                      <button
                        type="button"
                        disabled={!!loadingById[row.id]}
                        onClick={() => updateInquiryStatus(row.id, lastAttemptById[row.id])}
                        className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-[12px] font-bold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF] disabled:pointer-events-none disabled:opacity-60"
                      >
                        {lastAttemptById[row.id] === "closed" ? "Retry closing" : "Retry contacting"}
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>
              <div className="mt-3 flex shrink-0 flex-wrap items-center gap-2 sm:mt-0 sm:flex-col sm:items-end">
                {row.isNewLead ? (
                  <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-[12px] font-bold text-amber-900 ring-1 ring-amber-200">
                    New Lead
                  </span>
                ) : null}
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-[12px] font-bold ring-1 ${statusStyle(
                    row.status,
                  )}`}
                >
                  {statusLabel(row.status)}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={!!loadingById[row.id]}
                    onClick={() => setAssignment(row.id, row.assignedAdminId ? null : 1)}
                    className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-[12px] font-bold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF] disabled:pointer-events-none disabled:opacity-60"
                    title="Simple assignment toggle (MVP)."
                  >
                    {row.assignedAdminId ? "Unassign" : "Assign (MVP)"}
                  </button>
                </div>
                {row.status !== "closed" ? (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={!!loadingById[row.id]}
                      onClick={() => updateInquiryStatus(row.id, "contacted")}
                      className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-[12px] font-bold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF] disabled:pointer-events-none disabled:opacity-60"
                    >
                      {loadingById[row.id] && lastAttemptById[row.id] === "contacted"
                        ? "Contacting..."
                        : "Mark as Contacted"}
                    </button>
                    <button
                      type="button"
                      disabled={!!loadingById[row.id]}
                      onClick={() => updateInquiryStatus(row.id, "closed")}
                      className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-[12px] font-bold text-rose-700 shadow-sm transition hover:border-rose-300 hover:text-rose-800 disabled:pointer-events-none disabled:opacity-60"
                    >
                      {loadingById[row.id] && lastAttemptById[row.id] === "closed"
                        ? "Closing..."
                        : "Mark as Closed"}
                    </button>
                  </div>
                ) : null}
                {updatedById[row.id] ? (
                  <p className="text-[12px] font-medium text-emerald-700">Updated</p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

