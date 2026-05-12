"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { apiGet, apiPut } from "@/lib/api";

function normalizeStatus(s) {
  const v = String(s ?? "").trim().toLowerCase();
  return v === "pending" || v === "approved" || v === "rejected" ? v : "pending";
}

export default function AdminImagesClient() {
  const [status, setStatus] = useState("pending");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(0);
  const [rejectingId, setRejectingId] = useState(0);
  const [rejectReason, setRejectReason] = useState("");

  const load = useCallback(async (s) => {
    const st = normalizeStatus(s);
    setLoading(true);
    setError("");
    try {
      const data = await apiGet(`/api/admin/property-images?status=${encodeURIComponent(st)}&limit=80`);
      setRows(Array.isArray(data?.images) ? data.images : []);
    } catch (e) {
      setError(e?.message || "Failed to load images");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(status);
  }, [status, load]);

  const canModerate = useMemo(() => status === "pending", [status]);

  const approve = useCallback(
    async (id) => {
      const imageId = Number(id);
      if (!Number.isFinite(imageId) || imageId <= 0) return;
      if (!canModerate) return;

      setBusyId(imageId);
      setError("");
      setRejectingId(0);
      setRejectReason("");
      try {
        await apiPut(`/api/admin/property-images/${imageId}/moderate`, {
          status: "approved",
        });
        await load(status);
      } catch (e) {
        setError(e?.message || "Failed to update image");
      } finally {
        setBusyId(0);
      }
    },
    [canModerate, load, status],
  );

  const confirmReject = useCallback(async () => {
    const imageId = rejectingId;
    if (!Number.isFinite(imageId) || imageId <= 0) return;
    if (!canModerate) return;

    setBusyId(imageId);
    setError("");
    try {
      await apiPut(`/api/admin/property-images/${imageId}/moderate`, {
        status: "rejected",
        reason: rejectReason.trim() || undefined,
      });
      setRejectingId(0);
      setRejectReason("");
      await load(status);
    } catch (e) {
      setError(e?.message || "Failed to update image");
    } finally {
      setBusyId(0);
    }
  }, [canModerate, load, rejectingId, rejectReason, status]);

  return (
    <div className="mx-auto max-w-6xl p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[20px] font-extrabold text-[#111827]">Admin Images</div>
          <div className="text-[13px] text-[#6B7280]">
            Only <span className="font-semibold">approved</span> images show on public listings.
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            className={
              status === "pending"
                ? "rounded-xl bg-[#111827] px-3 py-2 text-[13px] font-bold text-white"
                : "rounded-xl border border-black/10 bg-white px-3 py-2 text-[13px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            }
            onClick={() => setStatus("pending")}
          >
            Pending
          </button>
          <button
            className={
              status === "approved"
                ? "rounded-xl bg-[#111827] px-3 py-2 text-[13px] font-bold text-white"
                : "rounded-xl border border-black/10 bg-white px-3 py-2 text-[13px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            }
            onClick={() => setStatus("approved")}
          >
            Approved
          </button>
          <button
            className={
              status === "rejected"
                ? "rounded-xl bg-[#111827] px-3 py-2 text-[13px] font-bold text-white"
                : "rounded-xl border border-black/10 bg-white px-3 py-2 text-[13px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            }
            onClick={() => setStatus("rejected")}
          >
            Rejected
          </button>
        </div>
      </div>

      {error ? (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-[13px] text-red-800">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="text-[14px] text-[#6B7280]">Loading…</div>
      ) : rows.length === 0 ? (
        <div className="rounded-xl border border-black/10 bg-white p-4 text-[14px] text-[#6B7280]">
          No images in <span className="font-semibold">{status}</span>.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((r) => (
            <div key={r.id} className="overflow-hidden rounded-2xl border border-black/10 bg-white">
              <div className="relative aspect-video bg-[#F3F4F6]">
                <Image
                  src={r.image_url}
                  alt={r.property_title || "Property image"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <div className="p-3">
                <div className="mb-1 line-clamp-1 text-[14px] font-extrabold text-[#111827]">
                  {r.property_title || "Untitled property"}
                </div>
                <div className="mb-2 flex items-center justify-between gap-2 text-[12px] text-[#6B7280]">
                  <Link className="truncate underline" href={`/india/listing/${encodeURIComponent(r.property_slug || "")}`}>
                    View listing
                  </Link>
                  <span className="rounded-full bg-[#F3F4F6] px-2 py-0.5 font-semibold text-[#111827]">
                    #{r.id} · {r.moderation_status}
                  </span>
                </div>

                {canModerate ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="flex-1 rounded-xl bg-[#16A34A] px-3 py-2 text-[13px] font-extrabold text-white disabled:opacity-60"
                        disabled={busyId === r.id}
                        onClick={() => approve(r.id)}
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        className="flex-1 rounded-xl bg-[#DC2626] px-3 py-2 text-[13px] font-extrabold text-white disabled:opacity-60"
                        disabled={busyId === r.id}
                        onClick={() => {
                          setRejectingId(Number(r.id));
                          setRejectReason("");
                        }}
                      >
                        Reject
                      </button>
                    </div>
                    {rejectingId === Number(r.id) ? (
                      <div className="rounded-xl border border-black/10 bg-[#FAFAFA] p-2">
                        <label className="block text-[11px] font-semibold text-[#374151]">
                          Reason (optional)
                          <textarea
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            rows={2}
                            className="mt-1 w-full resize-none rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[12px] text-[#111827] outline-none focus:border-[#DC2626]"
                            placeholder="e.g. Policy violation / NSFW"
                          />
                        </label>
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            className="flex-1 rounded-lg bg-[#DC2626] px-2 py-2 text-[12px] font-extrabold text-white disabled:opacity-60"
                            disabled={busyId === r.id}
                            onClick={() => confirmReject()}
                          >
                            Confirm reject
                          </button>
                          <button
                            type="button"
                            className="flex-1 rounded-lg border border-black/10 bg-white px-2 py-2 text-[12px] font-semibold text-[#374151] disabled:opacity-60"
                            disabled={busyId === r.id}
                            onClick={() => {
                              setRejectingId(0);
                              setRejectReason("");
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div className="text-[12px] text-[#6B7280]">
                    Reason: <span className="text-[#111827]">{r.moderation_reason || "—"}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

