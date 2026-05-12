"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardEmptyState from "@/features/dashboard/components/DashboardEmptyState";
import { apiGet, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";
import LeadConversationDrawer from "@/features/inquiries/LeadConversationDrawer";

function normalizeRole(role) {
  const r = String(role ?? "").trim().toLowerCase();
  return r === "admin" || r === "seller" || r === "user" ? r : "";
}

function statusStyle(status) {
  const s = String(status ?? "").toLowerCase();
  if (s === "contacted") return "bg-emerald-50 text-emerald-800 ring-emerald-100";
  if (s === "closed") return "bg-slate-100 text-slate-800 ring-slate-200";
  return "bg-amber-50 text-amber-900 ring-amber-100";
}

function statusLabel(status) {
  const s = String(status ?? "").toLowerCase();
  if (s === "contacted") return "Contacted";
  if (s === "closed") return "Closed";
  return "New";
}

function formatDate(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function maskPhone(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return "";
  const last4 = s.replace(/\D/g, "").slice(-4);
  if (!last4) return "••••";
  return `••••••${last4}`;
}

export default function InquiriesClient() {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [rows, setRows] = useState([]);
  const [actionLoadingById, setActionLoadingById] = useState({});
  const [actionErrorById, setActionErrorById] = useState({});
  const [openLeadId, setOpenLeadId] = useState(0);

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      const loc = typeof window !== "undefined" ? window.location : null;
      const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "";
      router.replace(buildLoginUrl({ next }));
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");
    setRows([]);

    apiGet("/api/profile", { signal: controller.signal })
      .then((profile) => {
        if (cancelled) return null;
        const role = normalizeRole(profile?.user?.role);
        if (role !== "seller") {
          router.replace("/dashboard");
          return null;
        }
        return apiGet("/api/my-inquiries", { signal: controller.signal });
      })
      .then((data) => {
        if (cancelled || !data) return;
        const list = Array.isArray(data.inquiries) ? data.inquiries : [];
        setRows(list);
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
  }, [router, hydrated, isAuthenticated]);

  const viewRows = useMemo(() => {
    return rows.map((r) => ({
      id: r.id,
      propertyId: r.property_id,
      title: r.title,
      date: formatDate(r.created_at),
      status: String(r.status ?? "pending").toLowerCase(),
      message: String(r.message ?? "").trim(),
      buyerName: String(r.buyer_name ?? "").trim(),
      buyerPhone: String(r.buyer_phone ?? "").trim(),
      buyerEmail: String(r.buyer_email ?? "").trim(),
      created_at: r.created_at,
      contacted_at: r.contacted_at,
      closed_at: r.closed_at,
      slug: r.slug,
      unreadCount: Number(r.unread_count ?? 0) || 0,
    }));
  }, [rows]);

  const openLead = useMemo(() => {
    const id = Number(openLeadId);
    if (!Number.isFinite(id) || id < 1) return null;
    return viewRows.find((x) => Number(x.id) === id) || null;
  }, [openLeadId, viewRows]);

  async function updateStatus(id, nextStatus) {
    const iid = Number(id);
    if (!Number.isFinite(iid) || iid < 1) return;
    const ns = String(nextStatus ?? "").toLowerCase();
    if (ns !== "contacted" && ns !== "closed") return;

    setActionLoadingById((p) => ({ ...p, [iid]: true }));
    setActionErrorById((p) => ({ ...p, [iid]: "" }));
    try {
      await apiPut(`/api/my-inquiries/${iid}`, { status: ns });
      setRows((prev) =>
        prev.map((x) => (Number(x.id) === iid ? { ...x, status: ns } : x)),
      );
    } catch (err) {
      setActionErrorById((p) => ({ ...p, [iid]: getErrorMessage(err) }));
    } finally {
      setActionLoadingById((p) => ({ ...p, [iid]: false }));
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Leads</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">Recent inquiries received on your listings.</p>
      </div>

      {status === "loading" ? (
        <p className="text-[14px] font-medium text-[#64748B]">Fetching data...</p>
      ) : status === "error" ? (
        <p className="text-[14px] font-medium text-[#EF4444]">{errorMessage}</p>
      ) : viewRows.length === 0 ? (
        <DashboardEmptyState variant="inquiries" />
      ) : (
        <ul className="space-y-3">
          {viewRows.map((row) => (
            <li
              key={row.id}
              className="rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-[0_6px_22px_rgba(15,23,42,0.06)] ring-1 ring-black/[0.04] transition hover:shadow-[0_10px_28px_rgba(15,23,42,0.08)] sm:flex sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[16px] font-bold leading-snug text-[#111827]">{row.title}</p>
                <p className="mt-1 text-[13px] font-medium text-[#64748B]">{row.date}</p>
                {row.buyerName || row.buyerPhone || row.buyerEmail ? (
                  <p className="mt-2 text-[12px] font-semibold text-[#64748B]">
                    {row.buyerName ? row.buyerName : "Buyer"}
                    {row.buyerPhone
                      ? ` • ${row.status === "contacted" || row.status === "closed" ? row.buyerPhone : maskPhone(row.buyerPhone)}`
                      : ""}
                    {row.buyerEmail ? ` • ${row.buyerEmail}` : ""}
                  </p>
                ) : null}
                {row.message ? (
                  <p className="mt-3 line-clamp-2 rounded-xl border border-[#EEF1F5] bg-[#FAFBFC] px-4 py-3 text-[13px] text-[#334155]">
                    {row.message}
                  </p>
                ) : null}
                {actionErrorById[row.id] ? (
                  <p className="mt-2 text-[12px] font-semibold text-[#EF4444]">{actionErrorById[row.id]}</p>
                ) : null}
              </div>
              <div className="mt-3 flex shrink-0 flex-col items-end gap-2 sm:mt-0">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-[12px] font-bold ring-1 ${statusStyle(
                    row.status,
                  )}`}
                >
                  {statusLabel(row.status)}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setOpenLeadId(Number(row.id))}
                    className="rounded-lg border border-[#216BFF] bg-[#EFF6FF] px-3 py-1.5 text-[12px] font-bold text-[#216BFF] hover:bg-[#DBEAFE]"
                  >
                    View
                    {row.unreadCount > 0 ? (
                      <span className="ml-2 inline-flex rounded-full bg-[#111827] px-2 py-0.5 text-[10px] font-extrabold text-white">
                        {row.unreadCount}
                      </span>
                    ) : null}
                  </button>
                  <button
                    type="button"
                    disabled={actionLoadingById[row.id] || row.status === "closed"}
                    onClick={() => updateStatus(row.id, "contacted")}
                    className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-[12px] font-bold text-[#111827] hover:bg-[#F9FAFB] disabled:opacity-50"
                    title={row.status === "closed" ? "Closed inquiries cannot be updated" : "Mark as contacted"}
                  >
                    Contacted
                  </button>
                  <button
                    type="button"
                    disabled={actionLoadingById[row.id] || row.status === "closed"}
                    onClick={() => updateStatus(row.id, "closed")}
                    className="rounded-lg bg-[#111827] px-3 py-1.5 text-[12px] font-bold text-white hover:brightness-110 disabled:opacity-50"
                    title={row.status === "closed" ? "Already closed" : "Close this inquiry"}
                  >
                    Close
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <LeadConversationDrawer
        open={Boolean(openLead)}
        lead={openLead}
        onClose={() => setOpenLeadId(0)}
        onUpdated={(patch) => {
          const iid = Number(patch?.id);
          if (!Number.isFinite(iid) || iid < 1) return;
          setRows((prev) => prev.map((x) => (Number(x.id) === iid ? { ...x, ...patch } : x)));
        }}
      />
    </div>
  );
}

