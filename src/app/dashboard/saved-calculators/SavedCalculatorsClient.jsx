"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiDelete, apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";

function fmtDate(d) {
  const v = d ? new Date(d) : null;
  if (!v || Number.isNaN(v.getTime())) return "";
  return v.toLocaleString("en-IN", { year: "numeric", month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" });
}

export default function SavedCalculatorsClient() {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [rows, setRows] = useState([]);

  const controllerRef = useRef(null);

  const load = useCallback(async () => {
    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus("loading");
    setErrorMessage("");

    try {
      const r = await apiGet(`/api/my-calculator-results?limit=50&offset=0`, { signal: controller.signal });
      setRows(Array.isArray(r?.rows) ? r.rows : []);
      setStatus("ready");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      setErrorMessage(getErrorMessage(err));
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      const loc = typeof window !== "undefined" ? window.location : null;
      const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "";
      router.replace(buildLoginUrl({ next }));
      return;
    }
    load();
    return () => {
      if (controllerRef.current) controllerRef.current.abort();
    };
  }, [hydrated, isAuthenticated, load, router]);

  const deleteRow = useCallback(
    async (id) => {
      setErrorMessage("");
      try {
        await apiDelete(`/api/my-calculator-results/${id}`);
        await load();
      } catch (err) {
        setErrorMessage(getErrorMessage(err));
      }
    },
    [load],
  );

  const grouped = useMemo(() => {
    const m = new Map();
    for (const r of rows) {
      const k = String(r?.tool_slug ?? "");
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(r);
    }
    return Array.from(m.entries()).sort((a, b) => b[1].length - a[1].length);
  }, [rows]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Saved calculations</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">Your saved results across calculators.</p>
      </div>

      {status === "loading" ? <p className="text-[14px] text-[#64748B]">Loading…</p> : null}
      {status === "error" ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-800">
          {errorMessage || "Could not load saved results"}
        </div>
      ) : null}

      {status === "ready" && rows.length === 0 ? (
        <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 text-[14px] text-[#64748B]">
          No saved results yet. Open any calculator and click <span className="font-bold text-[#0f294a]">Save result</span>.
        </div>
      ) : null}

      {status === "ready" && rows.length ? (
        <div className="space-y-6">
          {grouped.map(([tool, items]) => (
            <section key={tool} className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white">
              <div className="flex items-center justify-between gap-2 border-b border-[#E8ECF2] bg-[#FAFBFC] px-4 py-3">
                <div className="text-[14px] font-extrabold text-[#0f294a]">{tool || "unknown-tool"}</div>
                <div className="text-[12px] font-semibold text-[#64748B]">{items.length} saved</div>
              </div>
              <div className="divide-y divide-[#E8ECF2]">
                {items.map((r) => (
                  <div key={r.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="truncate text-[14px] font-bold text-[#111827]">{r.title}</div>
                      <div className="mt-0.5 text-[12px] text-[#64748B]">Saved: {fmtDate(r.created_at)}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => deleteRow(r.id)}
                        className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-bold text-[#0f294a]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}
    </div>
  );
}

