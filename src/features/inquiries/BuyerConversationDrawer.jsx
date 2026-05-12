"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { apiGet, apiPost } from "@/lib/api";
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
  if (role === "buyer") return "ml-auto bg-[#216BFF] text-white";
  if (role === "admin") return "bg-slate-900 text-white";
  return "bg-slate-100 text-slate-900";
}

export default function BuyerConversationDrawer({ open, inquiry, onClose, onRead }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState("");
  const [files, setFiles] = useState([]);
  const [sending, setSending] = useState(false);
  const scrollerRef = useRef(null);

  const inquiryId = Number(inquiry?.id ?? 0);

  useEffect(() => {
    if (!open) return;
    if (!Number.isFinite(inquiryId) || inquiryId < 1) return;
    let cancelled = false;
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setMessages([]);
    setFiles([]);
    apiGet(`/api/my-sent-inquiries/${inquiryId}/messages`, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        setMessages(Array.isArray(data?.messages) ? data.messages : []);
        onRead?.(inquiryId);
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
  }, [open, inquiryId, onRead]);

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

  const href = inquiry?.href || null;

  async function sendReply() {
    const msg = String(reply ?? "").trim();
    if (!msg && (!files || files.length === 0)) return;
    if (!Number.isFinite(inquiryId) || inquiryId < 1) return;
    setSending(true);
    setError("");
    try {
      const hasFiles = files && files.length > 0;
      if (hasFiles) {
        const fd = new FormData();
        fd.set("message", msg || "[Attachment]");
        for (const f of files) fd.append("files", f);
        await apiPost(`/api/my-sent-inquiries/${inquiryId}/messages`, fd);
      } else {
        await apiPost(`/api/my-sent-inquiries/${inquiryId}/messages`, { message: msg });
      }
      setReply("");
      setFiles([]);
      const data = await apiGet(`/api/my-sent-inquiries/${inquiryId}/messages`);
      setMessages(Array.isArray(data?.messages) ? data.messages : []);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-360 flex justify-end">
      <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close" onClick={() => (sending ? null : onClose?.())} />
      <aside className="relative flex h-full w-full max-w-[520px] flex-col bg-white shadow-[0_20px_80px_rgba(15,23,42,0.35)]">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Conversation</p>
            <p className="mt-1 truncate text-[16px] font-extrabold text-slate-900">{inquiry?.title || "—"}</p>
            {href ? (
              <Link className="mt-1 inline-flex text-[12px] font-bold text-[#216BFF] hover:underline" href={href} target="_blank">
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

        <div ref={scrollerRef} className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          {loading ? <p className="text-[13px] font-semibold text-slate-500">Loading messages…</p> : null}
          {error ? <p className="mb-3 text-[13px] font-semibold text-rose-600">{error}</p> : null}
          {messages.length === 0 && !loading ? (
            <p className="text-[13px] font-semibold text-slate-500">No messages yet.</p>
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
              placeholder="Type a message…"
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
            <p className="mt-2 text-[11px] font-semibold text-slate-500">{files.length} file(s) selected</p>
          ) : null}
        </div>
      </aside>
    </div>
  );
}

