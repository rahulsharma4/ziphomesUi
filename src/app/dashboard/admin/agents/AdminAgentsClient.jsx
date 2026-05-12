"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { apiGet, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function normalizeStatus(s) {
  const v = String(s ?? "").trim().toLowerCase();
  return v === "pending" || v === "approved" || v === "rejected" ? v : "pending";
}

function formatDate(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function AdminAgentsClient() {
  const router = useRouter();
  const [status, setStatus] = useState("pending");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(0);
  const [rejectingId, setRejectingId] = useState(0);
  const [rejectReason, setRejectReason] = useState("");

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
        const data = await apiGet(`/api/admin/agents?status=${encodeURIComponent(st)}`);
        setRows(Array.isArray(data?.agents) ? data.agents : []);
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

  const canModerate = useMemo(() => status === "pending", [status]);

  async function approve(id) {
    const agentId = Number(id);
    if (!Number.isFinite(agentId) || agentId <= 0) return;
    if (!canModerate) return;
    setBusyId(agentId);
    setError("");
    setRejectingId(0);
    setRejectReason("");
    try {
      await apiPut(`/api/admin/agents/${agentId}/status`, { status: "approved" });
      await load(status);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setBusyId(0);
    }
  }

  async function confirmReject() {
    const agentId = rejectingId;
    if (!Number.isFinite(agentId) || agentId <= 0) return;
    if (!canModerate) return;
    setBusyId(agentId);
    setError("");
    try {
      await apiPut(`/api/admin/agents/${agentId}/status`, {
        status: "rejected",
        rejection_reason: rejectReason.trim() || undefined,
      });
      setRejectingId(0);
      setRejectReason("");
      await load(status);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setBusyId(0);
    }
  }

  const cards = useMemo(() => {
    return rows.map((a) => {
      const img = a?.image_url ? String(a.image_url).trim() : "";
      return {
        id: a.id,
        name: String(a.name ?? "").trim() || "—",
        agency: String(a.agency ?? "").trim() || "—",
        title: String(a.title ?? "").trim(),
        rera: String(a.rera_id ?? "").trim(),
        areas: String(a.areas ?? "").trim(),
        city: String(a.city ?? "").trim(),
        phone: String(a.phone ?? "").trim(),
        whatsapp: String(a.whatsapp ?? "").trim(),
        createdAt: formatDate(a.created_at),
        img,
        status: String(a.status ?? "").trim().toLowerCase(),
        rejection: String(a.rejection_reason ?? "").trim(),
      };
    });
  }, [rows]);

  return (
    <div className="mx-auto max-w-6xl p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[20px] font-extrabold text-[#111827]">Admin Agents</div>
          <div className="text-[13px] text-[#6B7280]">
            Only <span className="font-semibold">approved</span> agents show on the public directory.
          </div>
        </div>

        <div className="flex items-center gap-2">
          {["pending", "approved", "rejected"].map((s) => (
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
        <p className="text-[14px] text-[#6B7280]">No agents found.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((a) => (
            <div key={a.id} className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm ring-1 ring-black/4">
              <div className="flex gap-4">
                <div className="relative h-[64px] w-[64px] overflow-hidden rounded-xl bg-[#F3F4F6] ring-1 ring-black/10">
                  {a.img ? (
                    <Image src={a.img} alt="" fill className="object-cover" sizes="64px" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[12px] font-extrabold text-[#94A3B8]">
                      {a.name.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-extrabold text-[#111827]">{a.name}</p>
                  <p className="mt-0.5 text-[12px] font-semibold text-[#64748B]">{a.agency}</p>
                  <p className="mt-1 text-[11px] font-semibold text-[#94A3B8]">
                    {a.rera ? `RERA: ${a.rera}` : "RERA: —"} • {a.createdAt}
                  </p>
                </div>
              </div>

              {a.title || a.city || a.areas ? (
                <div className="mt-4 rounded-xl border border-[#EEF1F5] bg-[#FAFBFC] p-4 text-[12px] text-[#334155]">
                  {a.title ? <p><span className="font-bold">Title:</span> {a.title}</p> : null}
                  {a.city ? <p className="mt-1"><span className="font-bold">City:</span> {a.city}</p> : null}
                  {a.areas ? <p className="mt-1"><span className="font-bold">Areas:</span> {a.areas}</p> : null}
                  {a.phone ? <p className="mt-1"><span className="font-bold">Phone:</span> {a.phone}</p> : null}
                  {a.whatsapp ? <p className="mt-1"><span className="font-bold">WhatsApp:</span> {a.whatsapp}</p> : null}
                </div>
              ) : null}

              {a.rejection ? (
                <p className="mt-3 text-[12px] font-semibold text-rose-700">Rejected: {a.rejection}</p>
              ) : null}

              {status === "pending" ? (
                <>
                  {rejectingId === a.id ? (
                    <div className="mt-4 space-y-2">
                      <input
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        placeholder="Reason (optional)"
                        className="h-10 w-full rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={busyId === a.id}
                          onClick={confirmReject}
                          className="flex-1 rounded-xl bg-rose-600 px-3 py-2 text-[12px] font-extrabold text-white disabled:opacity-60"
                        >
                          Confirm reject
                        </button>
                        <button
                          type="button"
                          disabled={busyId === a.id}
                          onClick={() => {
                            setRejectingId(0);
                            setRejectReason("");
                          }}
                          className="flex-1 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-[12px] font-extrabold text-[#111827] disabled:opacity-60"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        disabled={busyId === a.id}
                        onClick={() => approve(a.id)}
                        className="flex-1 rounded-xl bg-emerald-600 px-3 py-2 text-[12px] font-extrabold text-white disabled:opacity-60"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        disabled={busyId === a.id}
                        onClick={() => {
                          setRejectingId(a.id);
                          setRejectReason("");
                        }}
                        className="flex-1 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-[12px] font-extrabold text-[#111827] disabled:opacity-60"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

