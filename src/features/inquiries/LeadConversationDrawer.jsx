"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { apiGet, apiPost, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function IconClose() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function formatDateTime(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function bubbleStyle(role) {
  if (role === "seller") return "ml-auto bg-[#216BFF] text-white";
  if (role === "admin") return "bg-slate-900 text-white";
  return "bg-slate-100 text-slate-900";
}

export default function LeadConversationDrawer({ open, lead, onClose, onUpdated }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState("");
  const [files, setFiles] = useState([]);
  const [sending, setSending] = useState(false);
  const scrollerRef = useRef(null);

  const leadId = Number(lead?.id ?? 0);

  const timeline = useMemo(() => {
    if (!lead) return [];
    const t = [];
    if (lead?.created_at) t.push({ label: "Created", at: lead.created_at });
    if (lead?.contacted_at) t.push({ label: "Contacted", at: lead.contacted_at });
    if (lead?.closed_at) t.push({ label: "Closed", at: lead.closed_at });
    return t;
  }, [lead]);

  useEffect(() => {
    if (!open) return;
    if (!Number.isFinite(leadId) || leadId < 1) return;
    let cancelled = false;
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setMessages([]);
    setFiles([]);
    apiGet(`/api/my-inquiries/${leadId}/messages`, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        setMessages(Array.isArray(data?.messages) ? data.messages : []);
      })
      .catch((e) => {
        if (cancelled) return;
        if (e && e.name === "AbortError") return;
        setError(getErrorMessage(e));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [open, leadId]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      try {
        scrollerRef.current?.scrollTo?.({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
      } catch {}
    }, 50);
    return () => window.clearTimeout(t);
  }, [open, messages.length]);

  if (!open) return null;

  const buyerEmail = String(lead?.buyer_email ?? "").trim();
  const buyerPhone = String(lead?.buyer_phone ?? "").trim();
  const propertySlug = String(lead?.slug ?? "").trim();

  async function updateStatus(nextStatus) {
    if (!Number.isFinite(leadId) || leadId < 1) return;
    const s = String(nextStatus ?? "").toLowerCase();
    if (s !== "contacted" && s !== "closed") return;
    setError("");
    try {
      await apiPut(`/api/my-inquiries/${leadId}`, { status: s });
      onUpdated?.({ id: leadId, status: s });
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }

  async function sendReply() {
    const msg = String(reply ?? "").trim();
    if (!msg && (!files || files.length === 0)) return;
    if (!Number.isFinite(leadId) || leadId < 1) return;
    setSending(true);
    setError("");
    try {
      const hasFiles = files && files.length > 0;
      if (hasFiles) {
        const fd = new FormData();
        fd.set("message", msg || "[Attachment]");
        for (const f of files) fd.append("files", f);
        await apiPost(`/api/my-inquiries/${leadId}/messages`, fd);
      } else {
        await apiPost(`/api/my-inquiries/${leadId}/messages`, { message: msg });
      }
      setReply("");
      setFiles([]);
      const data = await apiGet(`/api/my-inquiries/${leadId}/messages`);
      setMessages(Array.isArray(data?.messages) ? data.messages : []);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-360 flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        aria-label="Close"
        onClick={() => (sending ? null : onClose?.())}
      />
      <aside className="relative flex h-full w-full max-w-[520px] flex-col bg-white shadow-[0_20px_80px_rgba(15,23,42,0.35)]">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Lead detail</p>
            <p className="mt-1 truncate text-[16px] font-extrabold text-slate-900">{lead?.title || "—"}</p>
            <p className="mt-0.5 text-[12px] font-semibold text-slate-500">
              {lead?.buyer_name ? String(lead.buyer_name) : "Buyer"}
              {buyerPhone ? ` • ${buyerPhone}` : ""}
              {buyerEmail ? ` • ${buyerEmail}` : ""}
            </p>
            {propertySlug ? (
              <Link className="mt-1 inline-flex text-[12px] font-bold text-[#216BFF] hover:underline" href={`/india/listing/${encodeURIComponent(propertySlug)}`} target="_blank">
                Open listing →
              </Link>
            ) : null}
          </div>
          <button
            type="button"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-60"
            onClick={onClose}
            disabled={sending}
          >
            <IconClose />
          </button>
        </div>

        <div className="border-b border-slate-100 px-5 py-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => updateStatus("contacted")}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12px] font-extrabold text-slate-800 hover:bg-slate-50"
            >
              Mark contacted
            </button>
            <button
              type="button"
              onClick={() => updateStatus("closed")}
              className="rounded-xl bg-slate-900 px-3 py-2 text-[12px] font-extrabold text-white hover:brightness-110"
            >
              Close lead
            </button>
            <button
              type="button"
              onClick={() => {
                if (!buyerPhone) return;
                const digits = buyerPhone.replace(/[^\d+]/g, "");
                window.open(`https://wa.me/${encodeURIComponent(digits)}`, "_blank", "noopener,noreferrer");
              }}
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[12px] font-extrabold text-emerald-800 hover:bg-emerald-100"
              title="Opens WhatsApp (stub link)"
            >
              WhatsApp (stub)
            </button>
            <button
              type="button"
              onClick={() => {
                if (!buyerEmail) return;
                window.location.href = `mailto:${buyerEmail}?subject=${encodeURIComponent("Regarding your inquiry")}`;
              }}
              className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-[12px] font-extrabold text-indigo-800 hover:bg-indigo-100"
              title="Opens email client (stub)"
            >
              Email (stub)
            </button>
          </div>

          {timeline.length ? (
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold text-slate-600">
              {timeline.map((t) => (
                <span key={t.label} className="rounded-full bg-slate-100 px-3 py-1">
                  {t.label}: {formatDateTime(t.at)}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div ref={scrollerRef} className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          {loading ? <p className="text-[13px] font-semibold text-slate-500">Loading messages…</p> : null}
          {error ? <p className="mb-3 text-[13px] font-semibold text-rose-600">{error}</p> : null}
          {messages.length === 0 && !loading ? (
            <p className="text-[13px] font-semibold text-slate-500">No messages yet. Send the first reply.</p>
          ) : (
            <div className="space-y-2">
              {messages.map((m) => (
                <div key={m.id} className={`max-w-[85%] rounded-2xl px-4 py-3 text-[13px] font-semibold ${bubbleStyle(m.sender_role)}`}>
                  <div className="whitespace-pre-wrap wrap-break-word">{String(m.message ?? "")}</div>
                  {Array.isArray(m.attachments) && m.attachments.length ? (
                    <div className="mt-2 space-y-1">
                      {m.attachments.map((a) => (
                        <a
                          key={a.id}
                          href={a.url}
                          target="_blank"
                          rel="noreferrer"
                          className="block rounded-lg bg-black/10 px-3 py-2 text-[12px] font-bold underline underline-offset-2"
                        >
                          {String(a.filename || "Attachment")}
                        </a>
                      ))}
                    </div>
                  ) : null}
                  <div className="mt-1 text-[10px] font-bold opacity-80">{formatDateTime(m.created_at)}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 border-t border-slate-100 bg-white px-5 py-4 shadow-[0_-8px_24px_rgba(15,23,42,0.06)]">
          <div className="flex gap-2">
            <input
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendReply();
                }
              }}
              placeholder="Type a reply…"
              className="h-11 flex-1 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 text-[14px] font-semibold text-slate-900 outline-none focus:border-[#216BFF] focus:bg-white focus:ring-4 focus:ring-[#216BFF]/12"
              disabled={sending}
            />
            <label className="inline-flex h-11 cursor-pointer items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 text-[12px] font-extrabold text-slate-700 hover:bg-slate-50">
              Attach
              <input
                type="file"
                multiple
                className="hidden"
                onChange={(e) => setFiles(Array.from(e.target.files || []))}
                disabled={sending}
              />
            </label>
            <button
              type="button"
              onClick={sendReply}
              disabled={sending || (!String(reply).trim() && (!files || files.length === 0))}
              className="rounded-2xl bg-[#216BFF] px-5 text-[13px] font-extrabold text-white disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send"}
            </button>
          </div>
          {files && files.length ? (
            <p className="mt-2 text-[11px] font-semibold text-slate-500">
              {files.length} file(s) selected
            </p>
          ) : null}
          <p className="mt-2 text-[11px] font-semibold text-slate-400">
            Attachments are stored locally in dev. Buyer will see them in the conversation too.
          </p>
        </div>
      </aside>
    </div>
  );
}

