"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost, getBaseUrl } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { buildLoginUrl, getToken, useAuth } from "@/context/AuthContext";

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[#64748B]">
      {label}
      {children}
    </label>
  );
}

export default function AgentApplyModal({ open, onClose, onSubmitted }) {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();
  const isAuthed = hydrated && isAuthenticated;

  const [status, setStatus] = useState("idle");
  const [uploading, setUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [form, setForm] = useState({
    name: "",
    agency: "",
    title: "",
    areas: "",
    rera_id: "",
    phone: "",
    whatsapp: "",
    city: "",
    image_url: "",
  });

  const firstInputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setErrorMessage("");
    setSuccessMessage("");
    setStatus("idle");
    setUploading(false);
    window.setTimeout(() => firstInputRef.current?.focus?.(), 0);
  }, [open]);

  const canSubmit = useMemo(() => {
    return Boolean(String(form.name).trim()) && Boolean(String(form.agency).trim());
  }, [form.agency, form.name]);

  function close() {
    if (status === "loading") return;
    onClose?.();
  }

  function redirectToLogin() {
    const loc = typeof window !== "undefined" ? window.location : null;
    const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "/find-agent";
    router.replace(buildLoginUrl({ next }));
  }

  async function submit() {
    if (status === "loading") return;
    if (!isAuthed) {
      redirectToLogin();
      return;
    }
    if (uploading) {
      setErrorMessage("Please wait for the image upload to finish.");
      return;
    }
    if (!canSubmit) return;

    setStatus("loading");
    setErrorMessage("");
    setSuccessMessage("");
    try {
      const payload = {
        name: String(form.name).trim(),
        agency: String(form.agency).trim(),
        title: String(form.title).trim() || undefined,
        areas: String(form.areas).trim() || undefined,
        rera_id: String(form.rera_id).trim() || undefined,
        phone: String(form.phone).trim() || undefined,
        whatsapp: String(form.whatsapp).trim() || undefined,
        city: String(form.city).trim() || undefined,
        image_url: String(form.image_url).trim() || undefined,
      };

      await apiPost("/api/agents/apply", payload);
      setSuccessMessage("Application submitted. Status: pending (awaiting admin approval).");
      setStatus("success");
      onSubmitted?.();
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
      setStatus("error");
    }
  }

  async function uploadImage(file) {
    if (!file) return;
    if (!isAuthed) {
      redirectToLogin();
      return;
    }
    setUploading(true);
    setErrorMessage("");
    try {
      const fd = new FormData();
      fd.append("image", file);
      const base = getBaseUrl();
      const token = getToken();
      const res = await fetch(`${base || ""}/api/agents/upload-image`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        body: fd,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) {
        const msg =
          json?.error?.message ||
          json?.message ||
          "Could not upload image";
        throw new Error(msg);
      }
      const url = json?.data?.url ? String(json.data.url).trim() : "";
      if (!url) throw new Error("Upload succeeded but no URL returned");
      setForm((p) => ({ ...p, image_url: url }));
    } catch (err) {
      setForm((p) => ({ ...p, image_url: "" }));
      setErrorMessage(getErrorMessage(err));
    } finally {
      setUploading(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-[720px] overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10">
        <div className="flex items-start justify-between gap-4 border-b border-[#EEF1F5] px-6 py-5">
          <div>
            <p className="text-[18px] font-extrabold text-[#111827]">Apply as an Agent</p>
            <p className="mt-1 text-[13px] font-medium text-[#64748B]">
              Your profile goes live only after admin approval (like 99acres workflow).
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-[12px] font-extrabold text-[#111827] hover:bg-[#F9FAFB]"
          >
            Close
          </button>
        </div>

        <div className="px-6 py-5">
          {errorMessage ? <p className="mb-3 text-[13px] font-semibold text-[#EF4444]">{errorMessage}</p> : null}
          {successMessage ? <p className="mb-3 text-[13px] font-semibold text-emerald-700">{successMessage}</p> : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name *">
              <input
                ref={firstInputRef}
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
                placeholder="Full name"
              />
            </Field>
            <Field label="Agency *">
              <input
                value={form.agency}
                onChange={(e) => setForm((p) => ({ ...p, agency: e.target.value }))}
                className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
                placeholder="Agency / brokerage"
              />
            </Field>
            <Field label="Title">
              <input
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
                placeholder="e.g. Senior Associate Director"
              />
            </Field>
            <Field label="RERA ID">
              <input
                value={form.rera_id}
                onChange={(e) => setForm((p) => ({ ...p, rera_id: e.target.value }))}
                className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
                placeholder="e.g. RERA-MH-12088"
              />
            </Field>
            <Field label="Areas / Specialization">
              <input
                value={form.areas}
                onChange={(e) => setForm((p) => ({ ...p, areas: e.target.value }))}
                className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
                placeholder="Flats, Gurgaon, Central Delhi"
              />
            </Field>
            <Field label="City">
              <input
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
                placeholder="e.g. Mumbai"
              />
            </Field>
            <Field label="Phone">
              <input
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
                placeholder="+91..."
              />
            </Field>
            <Field label="WhatsApp">
              <input
                value={form.whatsapp}
                onChange={(e) => setForm((p) => ({ ...p, whatsapp: e.target.value }))}
                className="h-10 rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
                placeholder="+91..."
              />
            </Field>
            <Field label="Profile image">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files && e.target.files[0] ? e.target.files[0] : null;
                  if (!f) return;
                  const objUrl = URL.createObjectURL(f);
                  setImagePreviewUrl(objUrl);
                  uploadImage(f);
                }}
                className="h-10 rounded-xl border border-[#E8ECF2] bg-white px-3 py-2 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
              />
              {imagePreviewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imagePreviewUrl}
                  alt=""
                  className="mt-2 h-20 w-20 rounded-xl border border-[#E8ECF2] object-cover"
                />
              ) : null}
              {form.image_url ? (
                <p className="mt-2 text-[11px] font-semibold text-[#64748B]">
                  Uploaded ✓
                </p>
              ) : null}
              {uploading ? <p className="mt-2 text-[11px] font-semibold text-[#64748B]">Uploading…</p> : null}
            </Field>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#EEF1F5] bg-[#FAFBFC] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] font-semibold text-[#64748B]">
            Required: Name + Agency. {isAuthed ? "Logged in." : "Login required to submit."}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={close}
              disabled={status === "loading"}
              className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-[12px] font-extrabold text-[#111827] disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={submit}
              disabled={!canSubmit || status === "loading" || uploading}
              className="rounded-xl bg-[#0052FF] px-4 py-2 text-[12px] font-extrabold text-white shadow-sm disabled:opacity-60"
            >
              {status === "loading" ? "Submitting…" : "Submit application"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

