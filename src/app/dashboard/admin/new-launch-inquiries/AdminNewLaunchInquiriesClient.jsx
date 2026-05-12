"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiGet, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function normalizeStatus(s) {
  const v = String(s ?? "").trim().toLowerCase();
  return v === "open" || v === "contacted" || v === "closed" ? v : "open";
}

function formatDate(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function maskPhone(s) {
  const v = String(s ?? "").trim();
  if (!v) return "";
  const last4 = v.slice(-4);
  return `${"*".repeat(Math.max(0, v.length - 4))}${last4}`;
}

export default function AdminNewLaunchInquiriesClient() {
  const router = useRouter();
  const [status, setStatus] = useState("open");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(0);

  const load = useCallback(
    async (s) => {
      const st = normalizeStatus(s);
      setLoading(true);
      setError("");
      try {
        const profile = await apiGet("/api/profile");
        const role = profile?.user?.role != null ? String(profile.user.role).toLowerCase() : "";
        if (role !== "admin") {
          router.replace("/dashboard");
          return;
        }
        const data = await apiGet(`/api/admin/new-launch-inquiries?status=${encodeURIComponent(st)}`);
        setRows(Array.isArray(data?.inquiries) ? data.inquiries : []);
      } catch (e) {
        setError(getErrorMessage(e));
        setRows([]);
      } finally {
        setLoading(false);
      }
    },
    [router],
  );

  useEffect(() => {
    load(status);
  }, [status, load]);

  async function setInquiryStatus(id, nextStatus) {
    const iid = Number(id);
    if (!Number.isFinite(iid) || iid <= 0) return;
    const st = normalizeStatus(nextStatus);
    setBusyId(iid);
    setError("");
    try {
      await apiPut(`/api/admin/new-launch-inquiries/${iid}/status`, { status: st });
      await load(status);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setBusyId(0);
    }
  }

  const cards = useMemo(() => {
    return rows.map((r) => ({
      id: r.id,
      projectName: String(r.project_name ?? "").trim() || "—",
      projectCity: String(r.project_city ?? "").trim() || "",
      projectSlug: String(r.project_slug ?? "").trim() || "",
      buyerName: String(r.buyer_name ?? "").trim() || "—",
      buyerEmail: String(r.buyer_email ?? "").trim() || "",
      buyerPhone: String(r.buyer_phone ?? "").trim() || "",
      message: String(r.message ?? "").trim() || "",
      channel: String(r.channel ?? "").trim() || "web",
      createdAt: formatDate(r.created_at),
      status: normalizeStatus(r.status),
    }));
  }, [rows]);

  return (
    <div className="mx-auto max-w-6xl p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[20px] font-extrabold text-[#111827]">Admin New Launch Enquiries</div>
          <div className="text-[13px] text-[#6B7280]">Leads captured from the “Enquire” button on new launch project pages.</div>
        </div>
        <div className="flex items-center gap-2">
          {["open", "contacted", "closed"].map((s) => (
            <button
              key={s}
              className={
                status === s
                  ? "rounded-xl bg-[#111827] px-3 py-2 text-[13px] font-bold text-white"
                  : "rounded-xl border border-black/10 bg-white px-3 py-2 text-[13px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
              }
              onClick={() => setStatus(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {error ? <p className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-[13px] text-rose-800">{error}</p> : null}

      {loading ? (
        <p className="text-[14px] text-[#6B7280]">Loading…</p>
      ) : cards.length === 0 ? (
        <p className="text-[14px] text-[#6B7280]">No enquiries found.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <div key={c.id} className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm ring-1 ring-black/4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[15px] font-extrabold text-[#111827]">{c.projectName}</p>
                  <p className="mt-0.5 text-[12px] font-semibold text-[#64748B]">{c.projectCity}</p>
                  {c.projectSlug ? (
                    <Link
                      className="mt-1 inline-flex text-[12px] font-bold text-[#216BFF] hover:underline"
                      href={`/india/new-launches/project?slug=${encodeURIComponent(c.projectSlug)}`}
                      target="_blank"
                    >
                      Open project →
                    </Link>
                  ) : null}
                </div>
                <div className="shrink-0 rounded-full bg-[#EEF2FF] px-3 py-1 text-[11px] font-extrabold text-[#3730A3]">
                  {c.status.toUpperCase()}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#EEF1F5] bg-[#FAFBFC] p-4 text-[12px] text-[#334155]">
                <p><span className="font-bold">Buyer:</span> {c.buyerName}</p>
                {c.buyerEmail ? <p className="mt-1"><span className="font-bold">Email:</span> {c.buyerEmail}</p> : null}
                {c.buyerPhone ? <p className="mt-1"><span className="font-bold">Phone:</span> {maskPhone(c.buyerPhone)}</p> : null}
                <p className="mt-1"><span className="font-bold">Channel:</span> {c.channel}</p>
                <p className="mt-1"><span className="font-bold">Created:</span> {c.createdAt}</p>
              </div>

              {c.message ? <p className="mt-3 text-[13px] font-semibold text-[#111827]">“{c.message}”</p> : null}

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={busyId === c.id}
                  onClick={() => setInquiryStatus(c.id, "contacted")}
                  className="rounded-xl bg-emerald-600 px-3 py-2 text-[12px] font-extrabold text-white disabled:opacity-60"
                >
                  Mark contacted
                </button>
                <button
                  type="button"
                  disabled={busyId === c.id}
                  onClick={() => setInquiryStatus(c.id, "closed")}
                  className="rounded-xl bg-slate-900 px-3 py-2 text-[12px] font-extrabold text-white disabled:opacity-60"
                >
                  Close
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

