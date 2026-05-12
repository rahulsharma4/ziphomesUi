"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import AgentCard from "./AgentCard";
import AgentApplyModal from "./AgentApplyModal";

const PAGE_SIZE = 12;
const BRAND = "#0052FF";

export default function FindAgentSection() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const controllerRef = useRef(null);
  const [applyOpen, setApplyOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const sp = new URLSearchParams(window.location.search || "");
      if (sp.get("apply") === "1") setApplyOpen(true);
    } catch {}
  }, []);

  useEffect(() => {
    if (controllerRef.current) controllerRef.current.abort();
    controllerRef.current = new AbortController();
    const signal = controllerRef.current.signal;
    const q = query.trim();
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    p.set("page", String(page));
    p.set("limit", String(PAGE_SIZE));

    setStatus("loading");
    setErrorMessage("");
    apiGet(`/api/agents?${p.toString()}`, { signal })
      .then((res) => {
        if (signal.aborted) return;
        setItems(Array.isArray(res?.items) ? res.items : []);
        setTotal(Number(res?.total) || 0);
        setTotalPages(Number(res?.totalPages) || 1);
        setStatus("success");
      })
      .catch((err) => {
        if (signal.aborted) return;
        setItems([]);
        setTotal(0);
        setTotalPages(1);
        setStatus("error");
        setErrorMessage(getErrorMessage(err));
      });

    return () => {
      controllerRef.current?.abort();
    };
  }, [query, page]);

  const safePage = Math.min(page, totalPages);

  const pageWindow = useMemo(() => {
    const windowSize = 5;
    let startP = Math.max(1, safePage - 2);
    let endP = Math.min(totalPages, startP + windowSize - 1);
    if (endP - startP < windowSize - 1) startP = Math.max(1, endP - windowSize + 1);
    const nums = [];
    for (let i = startP; i <= endP; i += 1) nums.push(i);
    return { nums, startP, endP };
  }, [safePage, totalPages]);

  return (
    <>
      <AgentApplyModal
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        onSubmitted={() => {
          // No reload needed, but helpful if user is trying to search themselves later.
        }}
      />
      <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-stretch">
          <label className="sr-only" htmlFor="agent-search">
            Search agents
          </label>
          <input
            id="agent-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search by agent name, RERA ID, agency, or location"
            className="min-h-[52px] flex-1 border-0 px-4 text-[15px] outline-none placeholder:text-[#9CA3AF] sm:min-h-[56px] sm:px-5"
          />
          <button
            type="button"
            disabled={status === "loading"}
            className="min-h-[52px] shrink-0 px-8 text-[15px] font-semibold text-white transition hover:brightness-110 disabled:opacity-70 sm:min-h-[56px]"
            style={{ backgroundColor: BRAND }}
          >
            {status === "loading" ? "…" : "Search"}
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] font-medium text-[#64748B]">
          Are you an agent? Apply to be listed (requires admin approval).
        </p>
        <button
          type="button"
          onClick={() => setApplyOpen(true)}
          className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-[13px] font-extrabold text-[#111827] shadow-sm hover:bg-[#F9FAFB]"
        >
          Apply as Agent
        </button>
      </div>

      {errorMessage ? <p className="mt-3 text-[12px] font-semibold text-[#EF4444]">{errorMessage}</p> : null}
      <p className="mt-5 text-[14px] text-[#6B7280]">
        Showing {total.toLocaleString()} agent{total === 1 ? "" : "s"} in India
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <AgentCard key={a.id} agent={a} />
        ))}
      </div>

      {status === "success" && total === 0 ? (
        <p className="mt-10 text-center text-[15px] text-[#6B7280]">No agents match your search.</p>
      ) : null}

      {totalPages > 1 ? (
        <nav
          className="mt-12 flex flex-wrap items-center justify-center gap-0.5 text-[15px]"
          aria-label="Pagination"
        >
          <button
            type="button"
            disabled={safePage <= 1 || status === "loading"}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded px-2 py-2 font-medium text-[#1F2937] disabled:opacity-35"
          >
            &lt;
          </button>
          {pageWindow.nums.map((n) => (
            <button
              key={n}
              type="button"
              disabled={status === "loading"}
              onClick={() => setPage(n)}
              className={`min-w-[40px] rounded px-2 py-2 font-semibold ${
                n === safePage ? "text-white shadow-sm" : "text-[#374151] hover:bg-[#F3F4F6]"
              } disabled:opacity-50`}
              style={n === safePage ? { backgroundColor: BRAND } : undefined}
            >
              {n}
            </button>
          ))}
          {pageWindow.endP < totalPages ? (
            <>
              <span className="px-1.5 text-[#9CA3AF]">…</span>
              <button
                type="button"
                disabled={status === "loading"}
                onClick={() => setPage(totalPages)}
                className={`min-w-[40px] rounded px-2 py-2 font-semibold ${
                  safePage === totalPages ? "text-white" : "text-[#374151] hover:bg-[#F3F4F6]"
                } disabled:opacity-50`}
                style={safePage === totalPages ? { backgroundColor: BRAND } : undefined}
              >
                {totalPages}
              </button>
            </>
          ) : null}
          <button
            type="button"
            disabled={safePage >= totalPages || status === "loading"}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded px-2 py-2 font-medium text-[#1F2937] disabled:opacity-35"
          >
            &gt;
          </button>
        </nav>
      ) : null}
    </>
  );
}
