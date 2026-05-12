"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function formatPriceInr(n) {
  const x = Number(n);
  if (!Number.isFinite(x)) return "";
  if (x >= 1e7) return `₹${(x / 1e7).toFixed(2)} Cr`;
  if (x >= 1e5) return `₹${(x / 1e5).toFixed(2)} L`;
  return `₹${x.toLocaleString("en-IN")}`;
}

function priceLabel(p) {
  const explicit = String(p?.price_label ?? "").trim();
  if (explicit) return explicit;
  const min = formatPriceInr(p?.price_min);
  const max = formatPriceInr(p?.price_max);
  if (min && max) return `${min} - ${max}`;
  if (min) return `From ${min}`;
  if (max) return `Up to ${max}`;
  return "Price on request";
}

const REGIONS = [
  { label: "All", city: "" },
  { label: "Mumbai", city: "Mumbai" },
  { label: "Delhi NCR", city: "Delhi NCR" },
  { label: "Bangalore", city: "Bangalore" },
  { label: "Hyderabad", city: "Hyderabad" },
  { label: "Pune", city: "Pune" },
];

function ProjectCard({ p }) {
  const img = String(p?.cover_image_url ?? "").trim();
  const district = String(p?.district ?? p?.locality ?? "").trim();

  return (
    <article className="overflow-hidden rounded-xl border border-[#E8ECF2] bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative aspect-[16/10] bg-[#EEF2F7]">
        {img ? (
          <Image src={img} alt="" fill className="object-cover" sizes="(max-width:768px) 100vw, 25vw" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[12px] font-semibold text-[#64748B]">
            No image
          </div>
        )}
        {p?.tag ? (
          <span className="absolute left-3 top-3 rounded-md bg-[#E91E8C] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            {p.tag}
          </span>
        ) : null}
      </div>
      <div className="p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">{district || p?.city}</p>
        <h3 className="mt-1 line-clamp-2 text-[16px] font-bold text-[#0f294a]">{p?.name}</h3>
        <p className="mt-2 text-[18px] font-extrabold text-[#216BFF]">{priceLabel(p)}</p>
        <p className="mt-1 text-[12px] text-[#64748B]">{p?.tenure ? String(p.tenure) : "Under construction / new launch"}</p>
        <Link
          href={`/india/new-launches/project?slug=${encodeURIComponent(String(p?.slug ?? ""))}`}
          className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-[#216BFF] py-2 text-[13px] font-bold text-[#216BFF] transition hover:bg-[#EFF6FF]"
        >
          View project
        </Link>
      </div>
    </article>
  );
}

export default function NewLaunchesClient() {
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const limit = 24;

  const controllerRef = useRef(null);

  const params = useMemo(() => ({ q, city, limit, offset }), [q, city, limit, offset]);

  const load = useCallback(async () => {
    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus("loading");
    setErrorMessage("");

    try {
      const qs = new URLSearchParams();
      if (params.q) qs.set("q", params.q);
      if (params.city) qs.set("city", params.city);
      qs.set("limit", String(params.limit));
      qs.set("offset", String(params.offset));

      const r = await apiGet(`/api/new-launches?${qs.toString()}`, { signal: controller.signal });
      const data = r ?? {};
      setRows(Array.isArray(data.rows) ? data.rows : []);
      setTotal(Number(data.total ?? 0) || 0);
      setStatus("ready");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      setStatus("error");
      setErrorMessage(getErrorMessage(err));
    }
  }, [params]);

  useEffect(() => {
    load();
    return () => {
      if (controllerRef.current) controllerRef.current.abort();
    };
  }, [load]);

  const pageInfo = useMemo(() => {
    const start = total === 0 ? 0 : offset + 1;
    const end = Math.min(offset + limit, total);
    return { start, end };
  }, [offset, limit, total]);

  return (
    <>
      <section className="border-b border-[#E8ECF2] bg-[#FAFBFC] py-4">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-2 px-4">
          {REGIONS.map((r) => (
            <button
              key={r.label}
              type="button"
              onClick={() => {
                setCity(r.city);
                setOffset(0);
              }}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold ${
                (city || "") === (r.city || "")
                  ? "bg-[#216BFF] text-white shadow-md"
                  : "bg-white text-[#475569] ring-1 ring-[#E5E7EB] hover:ring-[#216BFF]/40"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[24px] font-bold text-[#0f294a]">New launch projects</h2>
            <p className="mt-1 text-[14px] text-[#64748B]">
              Live projects from our database. Admin-approved projects show publicly.
            </p>
          </div>
          <div className="flex w-full max-w-[520px] gap-2 sm:w-auto">
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") setOffset(0);
              }}
              type="search"
              placeholder="Search project / developer / locality"
              className="min-h-[44px] flex-1 rounded-xl border border-[#E2E8F0] bg-white px-4 text-[14px] outline-none ring-[#216BFF] focus:ring-2"
            />
            <button
              type="button"
              onClick={() => setOffset(0)}
              className="shrink-0 rounded-xl bg-[#216BFF] px-5 text-[14px] font-bold text-white hover:bg-[#1a5ae6]"
            >
              Search
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#64748B]">
          <div>
            {status === "ready" ? (
              <span>
                Showing <span className="font-bold text-[#0f294a]">{pageInfo.start}</span>-
                <span className="font-bold text-[#0f294a]">{pageInfo.end}</span> of{" "}
                <span className="font-bold text-[#0f294a]">{total}</span>
              </span>
            ) : (
              <span>Loading…</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={offset <= 0 || status === "loading"}
              onClick={() => setOffset((o) => Math.max(0, o - limit))}
              className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 font-semibold text-[#0f294a] disabled:opacity-50"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={offset + limit >= total || status === "loading"}
              onClick={() => setOffset((o) => o + limit)}
              className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 font-semibold text-[#0f294a] disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>

        {status === "error" ? (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-800">
            {errorMessage || "Could not load new launches"}
          </div>
        ) : null}

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rows.map((p) => (
            <ProjectCard key={p.slug || p.id} p={p} />
          ))}
        </div>

        {status === "ready" && rows.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E8ECF2] bg-white p-6 text-[14px] text-[#475569]">
            No projects found for your filters.
          </div>
        ) : null}
      </main>
    </>
  );
}

