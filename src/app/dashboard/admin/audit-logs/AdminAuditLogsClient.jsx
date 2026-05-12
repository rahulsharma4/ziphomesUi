"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { propertyCtaSecondary } from "@/features/ui/propertyCtaStyles";

function formatWhen(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatMeta(meta) {
  if (meta == null) return "—";
  if (typeof meta === "string") {
    const t = meta.trim();
    if (!t) return "—";
    try {
      const parsed = JSON.parse(t);
      return JSON.stringify(parsed, null, 2);
    } catch {
      return t;
    }
  }
  try {
    return JSON.stringify(meta, null, 2);
  } catch {
    return String(meta);
  }
}

export default function AdminAuditLogsClient() {
  const router = useRouter();
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [logs, setLogs] = useState([]);
  const [limit, setLimit] = useState(50);
  const [refreshNonce, setRefreshNonce] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    setStatus("loading");
    setErrorMessage("");
    setLogs([]);

    apiGet("/api/profile", { signal: controller.signal })
      .then((profile) => {
        if (cancelled) return null;
        const role = profile?.user?.role != null ? String(profile.user.role).toLowerCase() : "";
        if (role !== "admin") {
          router.replace("/dashboard");
          return null;
        }
        return apiGet(`/api/admin/audit-logs?limit=${limit}`, { signal: controller.signal });
      })
      .then((data) => {
        if (cancelled || !data) return;
        const rows = Array.isArray(data.logs) ? data.logs : [];
        setLogs(rows);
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
  }, [router, limit, refreshNonce]);

  const rows = useMemo(() => {
    return logs.map((row) => ({
      id: row.id,
      action: String(row.action ?? "").trim() || "—",
      createdAt: formatWhen(row.created_at),
      adminLabel:
        String(row.admin_name ?? "").trim() ||
        (row.admin_id != null ? `Admin #${row.admin_id}` : "—"),
      adminEmail: String(row.admin_email ?? "").trim() || "",
      targetId: row.target_user_id,
      targetLabel:
        row.target_user_id == null
          ? "—"
          : String(row.target_user_name ?? "").trim() ||
            `User #${row.target_user_id}`,
      targetEmail: String(row.target_user_email ?? "").trim() || "",
      metaText: formatMeta(row.meta),
    }));
  }, [logs]);

  function reload() {
    setRefreshNonce((n) => n + 1);
  }

  if (status === "loading") {
    return <p className="text-[14px] font-medium text-[#64748B]">Loading audit logs…</p>;
  }

  if (status === "error") {
    return (
      <div className="space-y-3">
        <p className="text-[14px] font-medium text-[#EF4444]">{errorMessage || "Failed to load"}</p>
        <button
          type="button"
          className={`${propertyCtaSecondary} px-4 py-2 text-[13px]`}
          onClick={() => {
            setLimit(50);
            reload();
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Audit logs</h1>
          <p className="mt-1 text-[14px] text-[#64748B]">
            Append-only record of admin actions (e.g. user suspend/activate). New action types can be added as features grow.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 text-[13px] font-semibold text-[#374151]">
            Rows
            <select
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              className="h-10 rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#111827]"
            >
              {[25, 50, 100, 200].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <button type="button" onClick={reload} className={`${propertyCtaSecondary} px-4 py-2 text-[13px]`}>
            Refresh
          </button>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 text-[14px] font-medium text-[#64748B] ring-1 ring-black/4">
          No audit entries yet. Actions like suspending a user from Admin Users will appear here.
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto rounded-2xl border border-[#E8ECF2] bg-white shadow-[0_6px_22px_rgba(15,23,42,0.06)] ring-1 ring-black/4 lg:block">
            <table className="min-w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#E8ECF2] bg-[#F8FAFC] text-[11px] font-extrabold uppercase tracking-wide text-[#64748B]">
                  <th className="px-4 py-3">When</th>
                  <th className="px-4 py-3">Action</th>
                  <th className="px-4 py-3">Admin</th>
                  <th className="px-4 py-3">Target user</th>
                  <th className="px-4 py-3">Meta</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b border-[#F1F5F9] align-top last:border-0">
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-[#111827]">{r.createdAt}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8]">
                        {r.action}
                      </span>
                    </td>
                    <td className="max-w-[220px] px-4 py-3">
                      <div className="font-extrabold text-[#111827]">{r.adminLabel}</div>
                      {r.adminEmail ? (
                        <div className="truncate text-[12px] font-semibold text-[#64748B]">{r.adminEmail}</div>
                      ) : null}
                    </td>
                    <td className="max-w-[220px] px-4 py-3">
                      <div className="font-extrabold text-[#111827]">{r.targetLabel}</div>
                      {r.targetEmail ? (
                        <div className="truncate text-[12px] font-semibold text-[#64748B]">{r.targetEmail}</div>
                      ) : null}
                    </td>
                    <td className="max-w-md px-4 py-3">
                      <pre className="max-h-40 overflow-auto whitespace-pre-wrap wrap-break-word rounded-lg bg-[#F8FAFC] p-2 font-mono text-[11px] text-[#374151]">
                        {r.metaText}
                      </pre>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 lg:hidden">
            {rows.map((r) => (
              <div
                key={r.id}
                className="rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-[0_6px_22px_rgba(15,23,42,0.06)] ring-1 ring-black/4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-[#64748B]">{r.createdAt}</span>
                  <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8]">
                    {r.action}
                  </span>
                </div>
                <p className="mt-2 text-[13px] font-extrabold text-[#111827]">
                  Admin: {r.adminLabel}
                  {r.adminEmail ? <span className="block text-[12px] font-semibold text-[#64748B]">{r.adminEmail}</span> : null}
                </p>
                <p className="mt-2 text-[13px] font-extrabold text-[#111827]">
                  Target: {r.targetLabel}
                  {r.targetEmail ? <span className="block text-[12px] font-semibold text-[#64748B]">{r.targetEmail}</span> : null}
                </p>
                <pre className="mt-3 max-h-36 overflow-auto whitespace-pre-wrap wrap-break-word rounded-lg bg-[#F8FAFC] p-2 font-mono text-[11px] text-[#374151]">
                  {r.metaText}
                </pre>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
