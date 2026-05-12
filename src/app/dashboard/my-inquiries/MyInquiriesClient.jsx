"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardEmptyState from "@/features/dashboard/components/DashboardEmptyState";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";
import BuyerConversationDrawer from "@/features/inquiries/BuyerConversationDrawer";

function formatDate(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function statusLabel(status) {
  const s = String(status ?? "").toLowerCase();
  if (s === "contacted") return "Contacted";
  if (s === "closed") return "Closed";
  return "New";
}

function statusStyle(status) {
  const s = String(status ?? "").toLowerCase();
  if (s === "contacted") return "bg-emerald-50 text-emerald-800 ring-emerald-100";
  if (s === "closed") return "bg-slate-100 text-slate-800 ring-slate-200";
  return "bg-amber-50 text-amber-900 ring-amber-100";
}

export default function MyInquiriesClient() {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [rows, setRows] = useState([]);
  const [openId, setOpenId] = useState(0);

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

    apiGet("/api/my-sent-inquiries?page=1&limit=50", { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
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
  }, [hydrated, isAuthenticated, router]);

  const view = useMemo(() => {
    return rows.map((r) => {
      const slug = r.slug != null ? String(r.slug).trim() : "";
      const href = slug ? `/india/listing/${encodeURIComponent(slug)}` : null;
      return {
        id: r.id,
        title: r.title ?? "Property",
        date: formatDate(r.created_at),
        message: String(r.message ?? "").trim(),
        status: String(r.status ?? "pending").toLowerCase(),
        href,
        localityLine: [r.city, r.locality].filter(Boolean).join(", "),
        unreadCount: Number(r.unread_count ?? 0) || 0,
      };
    });
  }, [rows]);

  const openInquiry = useMemo(() => {
    const id = Number(openId);
    if (!Number.isFinite(id) || id < 1) return null;
    return view.find((x) => Number(x.id) === id) || null;
  }, [openId, view]);

  const handleRead = useCallback((iid) => {
    const id = Number(iid);
    if (!Number.isFinite(id) || id < 1) return;
    setRows((prev) => prev.map((x) => (Number(x.id) === id ? { ...x, unread_count: 0 } : x)));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">My Inquiries</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">Inquiries you have sent to sellers.</p>
      </div>

      {status === "loading" ? (
        <p className="text-[14px] font-medium text-[#64748B]">Fetching data...</p>
      ) : status === "error" ? (
        <p className="text-[14px] font-medium text-[#EF4444]">{errorMessage}</p>
      ) : view.length === 0 ? (
        <DashboardEmptyState variant="inquiries" />
      ) : (
        <ul className="space-y-3">
          {view.map((row) => (
            <li
              key={row.id}
              className="rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-[0_6px_22px_rgba(15,23,42,0.06)] ring-1 ring-black/[0.04] transition hover:shadow-[0_10px_28px_rgba(15,23,42,0.08)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  {row.href ? (
                    <Link href={row.href} className="text-[16px] font-extrabold text-[#111827] hover:text-[#216BFF]">
                      {row.title}
                    </Link>
                  ) : (
                    <p className="text-[16px] font-extrabold text-[#111827]">{row.title}</p>
                  )}
                  <p className="mt-1 text-[13px] font-medium text-[#64748B]">
                    {row.localityLine ? `${row.localityLine} • ` : ""}
                    {row.date}
                  </p>
                </div>
                <span className={`inline-flex rounded-full px-3 py-1 text-[12px] font-extrabold ring-1 ${statusStyle(row.status)}`}>
                  {statusLabel(row.status)}
                </span>
              </div>
              {row.message ? (
                <p className="mt-3 rounded-xl border border-[#EEF1F5] bg-[#FAFBFC] px-4 py-3 text-[13px] text-[#334155]">
                  {row.message}
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOpenId(Number(row.id))}
                  className="rounded-lg border border-[#216BFF] bg-[#EFF6FF] px-3 py-1.5 text-[12px] font-bold text-[#216BFF] hover:bg-[#DBEAFE]"
                >
                  View conversation
                  {row.unreadCount > 0 ? (
                    <span className="ml-2 inline-flex rounded-full bg-[#111827] px-2 py-0.5 text-[10px] font-extrabold text-white">
                      {row.unreadCount}
                    </span>
                  ) : null}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <BuyerConversationDrawer
        open={Boolean(openInquiry)}
        inquiry={openInquiry}
        onClose={() => setOpenId(0)}
        onRead={handleRead}
      />
    </div>
  );
}

