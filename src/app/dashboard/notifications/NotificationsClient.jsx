"use client";

import { useCallback, useEffect, useState } from "react";
import { apiGet, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function formatWhen(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function NotificationsClient() {
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const [listRes, countRes] = await Promise.all([
        apiGet("/api/activity/notifications?limit=50"),
        apiGet("/api/activity/notifications/unread-count"),
      ]);
      setItems(Array.isArray(listRes?.items) ? listRes.items : []);
      setUnread(Number(countRes?.count) || 0);
      setStatus("success");
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
      setItems([]);
      setUnread(0);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function markRead(id) {
    const nid = Number(id);
    if (!Number.isFinite(nid) || nid < 1) return;
    setBusyId(nid);
    setErrorMessage("");
    try {
      await apiPut(`/api/activity/notifications/${nid}/read`, {});
      const countRes = await apiGet("/api/activity/notifications/unread-count");
      setUnread(Number(countRes?.count) || 0);
      setItems((prev) =>
        prev.map((x) => (Number(x.id) === nid ? { ...x, read_at: x.read_at || new Date().toISOString() } : x)),
      );
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Notifications</h1>
          <p className="mt-1 text-[14px] text-[#64748B]">
            In-app messages (e.g. saved search alerts). Email uses a server stub until SMTP is connected.
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-[13px] font-semibold text-[#374151] shadow-sm hover:bg-[#F9FAFB]"
        >
          Refresh
        </button>
      </div>

      {status === "success" && unread > 0 ? (
        <p className="text-[13px] font-semibold text-[#216BFF]">{unread} unread</p>
      ) : null}

      {errorMessage ? <p className="text-[13px] font-semibold text-[#EF4444]">{errorMessage}</p> : null}

      {status === "loading" ? (
        <p className="text-[14px] font-medium text-[#64748B]">Loading…</p>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 text-[14px] font-medium text-[#64748B] ring-1 ring-black/4">
          No notifications yet. Enable alerts on a saved search under Search history.
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((n) => {
            const isUnread = n.read_at == null || String(n.read_at).trim() === "";
            return (
              <li
                key={n.id}
                className={`rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm ring-1 ring-black/4 sm:flex sm:items-start sm:justify-between sm:gap-4 ${
                  isUnread ? "border-[#BFDBFE] bg-[#EFF6FF]/40" : ""
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#64748B]">
                    {String(n.kind ?? "").trim() || "notice"} · {formatWhen(n.created_at)}
                  </p>
                  <p className="mt-1 text-[16px] font-extrabold text-[#111827]">{String(n.title ?? "").trim() || "Notice"}</p>
                  <p className="mt-2 whitespace-pre-wrap text-[13px] font-medium leading-relaxed text-[#475569]">
                    {String(n.body ?? "").trim()}
                  </p>
                </div>
                {isUnread ? (
                  <button
                    type="button"
                    disabled={busyId === n.id}
                    onClick={() => markRead(n.id)}
                    className="mt-3 shrink-0 rounded-xl bg-[#111827] px-4 py-2 text-[12px] font-extrabold text-white disabled:opacity-60 sm:mt-0"
                  >
                    {busyId === n.id ? "…" : "Mark read"}
                  </button>
                ) : (
                  <span className="mt-3 shrink-0 text-[11px] font-semibold text-[#94A3B8] sm:mt-1">Read</span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
