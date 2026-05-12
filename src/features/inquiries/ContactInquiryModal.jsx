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

export default function ContactInquiryModal({
  open,
  title = "Contact seller",
  initialMessage = "Hi, I'm interested in this property.",
  pending = false,
  error = "",
  onClose,
  onSend,
}) {
  const labelId = useId();
  const textareaRef = useRef(null);
  const [message, setMessage] = useState(initialMessage);

  useEffect(() => {
    if (!open) return;
    setMessage(initialMessage);
  }, [open, initialMessage]);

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
    const t = window.setTimeout(() => textareaRef.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[350] flex items-center justify-center overflow-y-auto p-4 sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        aria-label="Close contact dialog"
        onClick={() => (pending ? null : onClose?.())}
      />
      <div className="relative w-full max-w-[520px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_80px_rgba(15,23,42,0.25)]">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
              Inquiry
            </p>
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

        <div className="px-6 pb-6 pt-5">
          <label htmlFor={`${labelId}-message`} className="text-[13px] font-bold text-slate-800">
            Message (optional)
          </label>
          <textarea
            id={`${labelId}-message`}
            ref={textareaRef}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-[14px] font-medium text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-[#1e5af0] focus:bg-white focus:ring-4 focus:ring-[#1e5af0]/12"
            placeholder="Write a short message…"
            aria-labelledby={labelId}
          />

          {error ? (
            <p className="mt-3 text-[13px] font-semibold text-[#EF4444]">{error}</p>
          ) : null}

          <div className="mt-5 grid grid-cols-2 gap-3">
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
              onClick={() => onSend?.(message)}
              disabled={pending}
            >
              {pending ? "Sending..." : "Send"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

