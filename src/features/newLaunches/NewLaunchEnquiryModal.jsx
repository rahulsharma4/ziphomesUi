"use client";

import { useEffect, useId, useRef, useState } from "react";

function IconClose() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5 text-[12px] font-bold text-slate-600">
      {label}
      {children}
    </label>
  );
}

export default function NewLaunchEnquiryModal({
  open,
  title = "Enquire about this project",
  pending = false,
  error = "",
  onClose,
  onSend,
}) {
  const labelId = useId();
  const firstRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  useEffect(() => {
    if (!open) return;
    setForm({ name: "", email: "", phone: "", message: "" });
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => firstRef.current?.focus?.(), 0);
    return () => window.clearTimeout(t);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[350] flex items-center justify-center overflow-y-auto p-4 sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        aria-label="Close dialog"
        onClick={() => (pending ? null : onClose?.())}
      />
      <div className="relative w-full max-w-[560px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_80px_rgba(15,23,42,0.25)]">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Enquiry</p>
            <h2 id={labelId} className="mt-1 truncate text-[18px] font-extrabold text-slate-900">
              {title}
            </h2>
          </div>
          <button
            type="button"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-60"
            onClick={onClose}
            disabled={pending}
            aria-label="Close"
          >
            <IconClose />
          </button>
        </div>

        <div className="grid gap-3 px-6 pb-6 pt-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Name (optional)">
              <input
                ref={firstRef}
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="h-11 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 text-[14px] font-semibold text-slate-900 outline-none transition focus:border-[#1e5af0] focus:bg-white focus:ring-4 focus:ring-[#1e5af0]/12"
                placeholder="Your name"
                disabled={pending}
              />
            </Field>
            <Field label="Phone / WhatsApp (optional)">
              <input
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                className="h-11 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 text-[14px] font-semibold text-slate-900 outline-none transition focus:border-[#1e5af0] focus:bg-white focus:ring-4 focus:ring-[#1e5af0]/12"
                placeholder="+91…"
                disabled={pending}
              />
            </Field>
          </div>

          <Field label="Email (optional)">
            <input
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="h-11 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 text-[14px] font-semibold text-slate-900 outline-none transition focus:border-[#1e5af0] focus:bg-white focus:ring-4 focus:ring-[#1e5af0]/12"
              placeholder="you@example.com"
              disabled={pending}
            />
          </Field>

          <Field label="Message (optional)">
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              className="resize-none rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-[14px] font-medium text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-[#1e5af0] focus:bg-white focus:ring-4 focus:ring-[#1e5af0]/12"
              placeholder="Any preferences (budget, BHK, possession)…"
              disabled={pending}
              aria-labelledby={labelId}
            />
          </Field>

          {error ? <p className="text-[13px] font-semibold text-[#EF4444]">{error}</p> : null}

          <div className="mt-1 grid grid-cols-2 gap-3">
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-[14px] font-extrabold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
              onClick={onClose}
              disabled={pending}
            >
              Cancel
            </button>
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center rounded-2xl bg-[#216BFF] text-[14px] font-extrabold text-white shadow-lg shadow-[#216BFF]/25 transition hover:bg-[#1B5AF0] disabled:opacity-60"
              onClick={() => onSend?.(form)}
              disabled={pending}
            >
              {pending ? "Sending..." : "Send enquiry"}
            </button>
          </div>

          <p className="text-[11px] font-semibold text-slate-400">
            Tip: You can submit without login. (If logged in, we auto-fill snapshot server-side when possible.)
          </p>
        </div>
      </div>
    </div>
  );
}

