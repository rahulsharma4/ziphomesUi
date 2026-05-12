"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { apiGet, apiPost, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function normalizeStatus(s) {
  const v = String(s ?? "").trim().toLowerCase();
  return v === "pending" || v === "approved" || v === "rejected" ? v : "pending";
}

function toNumOrEmpty(v) {
  const s = String(v ?? "").trim();
  if (!s) return "";
  const n = Number(s);
  return Number.isFinite(n) ? s : "";
}

function toIntOrEmpty(v) {
  const s = String(v ?? "").trim();
  if (!s) return "";
  const n = parseInt(s, 10);
  return Number.isFinite(n) ? s : "";
}

export default function AdminNewLaunchesClient() {
  const router = useRouter();
  const [status, setStatus] = useState("pending");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(0);

  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    name: "",
    developer: "",
    city: "",
    locality: "",
    district: "",
    price_min: "",
    price_max: "",
    price_label: "",
    tenure: "",
    tag: "",
    possession_year: "",
    latitude: "",
    longitude: "",
    cover_image_url: "",
    brochure_url: "",
  });
  const [uploading, setUploading] = useState(false);
  const [rejectingId, setRejectingId] = useState(0);
  const [rejectReason, setRejectReason] = useState("");

  const fileInputRef = useRef(null);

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
        const data = await apiGet(`/api/admin/new-launches?status=${encodeURIComponent(st)}`);
        setRows(Array.isArray(data?.projects) ? data.projects : []);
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

  async function uploadCoverImage(file) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("image", file);
      const r = await apiPost("/api/admin/new-launches/upload-image", fd);
      const url = r?.data?.url ?? r?.url ?? r?.data?.url;
      if (!url) throw new Error("Upload failed");
      setForm((prev) => ({ ...prev, cover_image_url: url }));
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setUploading(false);
    }
  }

  async function createProject() {
    const name = String(form.name).trim();
    const city = String(form.city).trim();
    if (!name || !city) {
      setError("Name and City are required.");
      return;
    }
    setCreating(true);
    setError("");
    try {
      await apiPost("/api/admin/new-launches", {
        ...form,
        price_min: toNumOrEmpty(form.price_min) ? Number(form.price_min) : undefined,
        price_max: toNumOrEmpty(form.price_max) ? Number(form.price_max) : undefined,
        possession_year: toIntOrEmpty(form.possession_year) ? parseInt(form.possession_year, 10) : undefined,
        latitude: toNumOrEmpty(form.latitude) ? Number(form.latitude) : undefined,
        longitude: toNumOrEmpty(form.longitude) ? Number(form.longitude) : undefined,
      });
      setForm({
        name: "",
        developer: "",
        city: "",
        locality: "",
        district: "",
        price_min: "",
        price_max: "",
        price_label: "",
        tenure: "",
        tag: "",
        possession_year: "",
        latitude: "",
        longitude: "",
        cover_image_url: "",
        brochure_url: "",
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
      await load(status);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setCreating(false);
    }
  }

  async function approve(id) {
    const pid = Number(id);
    if (!Number.isFinite(pid) || pid <= 0) return;
    setBusyId(pid);
    setError("");
    try {
      await apiPut(`/api/admin/new-launches/${pid}/status`, { status: "approved" });
      await load(status);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setBusyId(0);
    }
  }

  async function confirmReject() {
    const pid = Number(rejectingId);
    if (!Number.isFinite(pid) || pid <= 0) return;
    setBusyId(pid);
    setError("");
    try {
      await apiPut(`/api/admin/new-launches/${pid}/status`, {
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
    return rows.map((p) => {
      const img = p?.cover_image_url ? String(p.cover_image_url).trim() : "";
      return {
        id: p.id,
        slug: String(p.slug ?? "").trim(),
        name: String(p.name ?? "").trim() || "—",
        developer: String(p.developer ?? "").trim(),
        city: String(p.city ?? "").trim(),
        locality: String(p.locality ?? "").trim(),
        district: String(p.district ?? "").trim(),
        tag: String(p.tag ?? "").trim(),
        status: String(p.status ?? "").trim().toLowerCase(),
        rejection: String(p.rejection_reason ?? "").trim(),
        img,
      };
    });
  }, [rows]);

  return (
    <div className="mx-auto max-w-6xl p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[20px] font-extrabold text-[#111827]">Admin New Launches</div>
          <div className="text-[13px] text-[#6B7280]">
            Only <span className="font-semibold">approved</span> projects show on `/india/new-launches`.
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

      <div className="mb-6 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm ring-1 ring-black/4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="text-[15px] font-extrabold text-[#111827]">Create project (pending)</div>
          <button
            type="button"
            onClick={createProject}
            disabled={creating || uploading}
            className="rounded-xl bg-[#216BFF] px-4 py-2 text-[12px] font-extrabold text-white disabled:opacity-60"
          >
            Create
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <input
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            placeholder="Project name *"
            className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
          />
          <input
            value={form.developer}
            onChange={(e) => setForm((p) => ({ ...p, developer: e.target.value }))}
            placeholder="Developer"
            className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
          />
          <input
            value={form.city}
            onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
            placeholder="City * (ex: Delhi NCR)"
            className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
          />
          <input
            value={form.locality}
            onChange={(e) => setForm((p) => ({ ...p, locality: e.target.value }))}
            placeholder="Locality"
            className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
          />
          <input
            value={form.district}
            onChange={(e) => setForm((p) => ({ ...p, district: e.target.value }))}
            placeholder="District / corridor"
            className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
          />
          <input
            value={form.tag}
            onChange={(e) => setForm((p) => ({ ...p, tag: e.target.value }))}
            placeholder="Tag (ex: Premium)"
            className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
          />

          <div className="grid grid-cols-2 gap-3 md:col-span-2">
            <input
              value={form.price_label}
              onChange={(e) => setForm((p) => ({ ...p, price_label: e.target.value }))}
              placeholder="Price label (ex: ₹1.2 Cr onwards)"
              className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
            />
            <input
              value={form.tenure}
              onChange={(e) => setForm((p) => ({ ...p, tenure: e.target.value }))}
              placeholder="Tenure (ex: 30:70 plan)"
              className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 md:col-span-2">
            <input
              value={form.price_min}
              onChange={(e) => setForm((p) => ({ ...p, price_min: e.target.value }))}
              placeholder="Price min (number)"
              className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
            />
            <input
              value={form.price_max}
              onChange={(e) => setForm((p) => ({ ...p, price_max: e.target.value }))}
              placeholder="Price max (number)"
              className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 md:col-span-2">
            <input
              value={form.possession_year}
              onChange={(e) => setForm((p) => ({ ...p, possession_year: e.target.value }))}
              placeholder="Possession year"
              className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
            />
            <input
              value={form.latitude}
              onChange={(e) => setForm((p) => ({ ...p, latitude: e.target.value }))}
              placeholder="Latitude"
              className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
            />
            <input
              value={form.longitude}
              onChange={(e) => setForm((p) => ({ ...p, longitude: e.target.value }))}
              placeholder="Longitude"
              className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
            />
          </div>

          <div className="md:col-span-2 grid gap-3 md:grid-cols-2">
            <input
              value={form.brochure_url}
              onChange={(e) => setForm((p) => ({ ...p, brochure_url: e.target.value }))}
              placeholder="Brochure URL"
              className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#111827]/30"
            />
            <div className="flex items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                disabled={uploading}
                onChange={(e) => {
                  const f = e.target.files && e.target.files[0];
                  uploadCoverImage(f);
                }}
                className="block w-full text-[13px]"
              />
            </div>
          </div>

          {form.cover_image_url ? (
            <div className="md:col-span-2 flex items-center gap-3">
              <div className="relative h-[56px] w-[56px] overflow-hidden rounded-xl bg-[#F3F4F6] ring-1 ring-black/10">
                <Image src={form.cover_image_url} alt="" fill className="object-cover" sizes="56px" />
              </div>
              <div className="min-w-0">
                <div className="text-[12px] font-bold text-[#111827]">Cover image uploaded</div>
                <div className="truncate text-[12px] text-[#6B7280]">{form.cover_image_url}</div>
              </div>
            </div>
          ) : null}

          {uploading ? <p className="md:col-span-2 text-[12px] text-[#6B7280]">Uploading image…</p> : null}
        </div>
      </div>

      {loading ? (
        <p className="text-[14px] text-[#6B7280]">Loading…</p>
      ) : cards.length === 0 ? (
        <p className="text-[14px] text-[#6B7280]">No projects found.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((p) => (
            <div key={p.id} className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm ring-1 ring-black/4">
              <div className="flex gap-4">
                <div className="relative h-[64px] w-[64px] overflow-hidden rounded-xl bg-[#F3F4F6] ring-1 ring-black/10">
                  {p.img ? (
                    <Image src={p.img} alt="" fill className="object-cover" sizes="64px" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[12px] font-extrabold text-[#94A3B8]">
                      {p.name.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-extrabold text-[#111827]">{p.name}</p>
                  <p className="mt-0.5 text-[12px] font-semibold text-[#64748B]">
                    {p.developer ? `${p.developer} • ` : ""}
                    {p.city}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-[#94A3B8]">
                    {p.district || p.locality || "—"} • slug: {p.slug || "—"}
                  </p>
                </div>
              </div>

              {p.rejection ? (
                <p className="mt-3 text-[12px] font-semibold text-rose-700">Rejected: {p.rejection}</p>
              ) : null}

              {status === "pending" ? (
                <>
                  {rejectingId === p.id ? (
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
                          disabled={busyId === p.id}
                          onClick={confirmReject}
                          className="flex-1 rounded-xl bg-rose-600 px-3 py-2 text-[12px] font-extrabold text-white disabled:opacity-60"
                        >
                          Confirm reject
                        </button>
                        <button
                          type="button"
                          disabled={busyId === p.id}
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
                        disabled={busyId === p.id}
                        onClick={() => approve(p.id)}
                        className="flex-1 rounded-xl bg-emerald-600 px-3 py-2 text-[12px] font-extrabold text-white disabled:opacity-60"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        disabled={busyId === p.id}
                        onClick={() => {
                          setRejectingId(p.id);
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

