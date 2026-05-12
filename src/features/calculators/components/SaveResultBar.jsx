"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { apiDelete, apiGet, apiPost } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";

function fmtDate(d) {
  const v = d ? new Date(d) : null;
  if (!v || Number.isNaN(v.getTime())) return "";
  return v.toLocaleString("en-IN", { year: "numeric", month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" });
}

export default function SaveResultBar({ toolSlug, buildTitle, inputs, result }) {
  const { hydrated, isAuthenticated } = useAuth();
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [savedRows, setSavedRows] = useState([]);

  const controllerRef = useRef(null);

  const title = useMemo(() => {
    try {
      return String(buildTitle ? buildTitle() : "Saved calculation").trim() || "Saved calculation";
    } catch {
      return "Saved calculation";
    }
  }, [buildTitle]);

  const loadMine = useCallback(async () => {
    if (!isAuthenticated) return;
    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus("loading");
    setErrorMessage("");
    try {
      const qs = new URLSearchParams();
      if (toolSlug) qs.set("tool_slug", toolSlug);
      qs.set("limit", "10");
      qs.set("offset", "0");
      const r = await apiGet(`/api/my-calculator-results?${qs.toString()}`, { signal: controller.signal });
      setSavedRows(Array.isArray(r?.rows) ? r.rows : []);
      setStatus("ready");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      setStatus("error");
      setErrorMessage(getErrorMessage(err));
    }
  }, [isAuthenticated, toolSlug]);

  useEffect(() => {
    if (!hydrated) return;
    loadMine();
    return () => {
      if (controllerRef.current) controllerRef.current.abort();
    };
  }, [hydrated, loadMine]);

  const save = useCallback(async () => {
    setErrorMessage("");
    if (!hydrated) return;
    if (!isAuthenticated) {
      const loc = typeof window !== "undefined" ? window.location : null;
      const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "";
      window.location.href = buildLoginUrl({ next });
      return;
    }

    setSaving(true);
    try {
      await apiPost(`/api/my-calculator-results`, {
        tool_slug: toolSlug,
        title,
        inputs_json: inputs ?? {},
        result_json: result ?? {},
      });
      await loadMine();
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }, [hydrated, inputs, isAuthenticated, loadMine, result, title, toolSlug]);

  const deleteOne = useCallback(
    async (id) => {
      setErrorMessage("");
      try {
        await apiDelete(`/api/my-calculator-results/${id}`);
        await loadMine();
      } catch (err) {
        setErrorMessage(getErrorMessage(err));
      }
    },
    [loadMine],
  );

  return (
    <section className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-[14px] font-extrabold text-[#0f294a]">Save this result</div>
          <div className="mt-0.5 text-[12px] text-[#64748B]">Save snapshots so you can compare later.</div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="rounded-xl bg-[#216BFF] px-4 py-2 text-[13px] font-extrabold text-white disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save result"}
          </button>
          <Link
            href="/dashboard/saved-calculators"
            className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-[13px] font-bold text-[#0f294a]"
          >
            View all
          </Link>
        </div>
      </div>

      {errorMessage ? (
        <div className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-[13px] text-red-800">{errorMessage}</div>
      ) : null}

      {status === "ready" && savedRows.length ? (
        <div className="mt-4 overflow-hidden rounded-xl border border-[#E8ECF2]">
          <div className="bg-[#FAFBFC] px-3 py-2 text-[12px] font-bold text-[#64748B]">Recent saves</div>
          <div className="divide-y divide-[#E8ECF2]">
            {savedRows.map((r) => (
              <div key={r.id} className="flex flex-col gap-2 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-bold text-[#111827]">{r.title}</div>
                  <div className="mt-0.5 text-[12px] text-[#64748B]">{fmtDate(r.created_at)}</div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteOne(r.id)}
                  className="self-start rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-bold text-[#0f294a] sm:self-auto"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

