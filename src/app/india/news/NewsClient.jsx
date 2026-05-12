"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

const CATS = [
  { label: "All", value: "" },
  { label: "New launches", value: "New launches" },
  { label: "Property news", value: "Property news" },
  { label: "Apartments", value: "Apartments" },
  { label: "Villas", value: "Villas" },
  { label: "Plots", value: "Plots" },
  { label: "Rental", value: "Rental" },
  { label: "Commercial", value: "Commercial" },
  { label: "Mortgage", value: "Mortgage" },
  { label: "Guides", value: "Guides" },
  { label: "Market insights", value: "Market insights" },
];

function fmtDate(d) {
  const v = d ? new Date(d) : null;
  if (!v || Number.isNaN(v.getTime())) return "";
  return v.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "2-digit" });
}

function ArticleCard({ a }) {
  const img = String(a?.cover_image_url ?? "").trim();
  const href = `/india/news/article?slug=${encodeURIComponent(String(a?.slug ?? ""))}`;
  return (
    <article className="overflow-hidden rounded-xl border border-[#E8ECF2] bg-white shadow-sm transition hover:shadow-lg">
      <Link href={href} className="block">
        <div className="relative aspect-16/10 bg-[#EEF2F7]">
          {img ? (
            <Image src={img} alt="" fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[12px] font-semibold text-[#64748B]">
              No image
            </div>
          )}
        </div>
        <div className="p-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#216BFF]">
            {String(a?.category ?? "").trim() || "News"}
          </p>
          <h3 className="mt-2 line-clamp-2 text-[16px] font-bold leading-snug text-[#0f294a]">
            {String(a?.title ?? "")}
          </h3>
          {a?.excerpt ? <p className="mt-2 line-clamp-2 text-[13px] text-[#64748B]">{a.excerpt}</p> : null}
          <p className="mt-3 text-[12px] text-[#94A3B8]">
            {fmtDate(a?.published_at) || fmtDate(a?.created_at)}
          </p>
        </div>
      </Link>
    </article>
  );
}

export default function NewsClient() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const limit = 18;

  const controllerRef = useRef(null);
  const params = useMemo(() => ({ q, category, limit, offset }), [q, category, limit, offset]);

  const load = useCallback(async () => {
    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus("loading");
    setErrorMessage("");

    try {
      const qs = new URLSearchParams();
      if (params.q) qs.set("q", params.q);
      if (params.category) qs.set("category", params.category);
      qs.set("limit", String(params.limit));
      qs.set("offset", String(params.offset));

      const r = await apiGet(`/api/news?${qs.toString()}`, { signal: controller.signal });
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

  const featured = useMemo(() => (rows.length ? rows[0] : null), [rows]);
  const rest = useMemo(() => (rows.length ? rows.slice(1) : []), [rows]);
  const canPrev = offset > 0 && status !== "loading";
  const canNext = offset + limit < total && status !== "loading";

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex w-full max-w-[640px] gap-2">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") setOffset(0);
              }}
              type="search"
              placeholder="Search news / guides"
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
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!canPrev}
              onClick={() => setOffset((o) => Math.max(0, o - limit))}
              className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#0f294a] disabled:opacity-50"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={!canNext}
              onClick={() => setOffset((o) => o + limit)}
              className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#0f294a] disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <section className="border-b border-[#E8ECF2] bg-[#FAFBFC] py-3">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-2 px-4 sm:px-6 lg:px-8">
          {CATS.map((c) => {
            const active = (category || "") === (c.value || "");
            return (
              <button
                key={c.label}
                type="button"
                onClick={() => {
                  setCategory(c.value);
                  setOffset(0);
                }}
                className={
                  active
                    ? "rounded-full bg-[#216BFF] px-3 py-1.5 text-[12px] font-extrabold text-white"
                    : "rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#475569] hover:border-[#216BFF]/40 hover:text-[#216BFF]"
                }
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        {status === "error" ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-800">
            {errorMessage || "Could not load news"}
          </div>
        ) : null}

        {status === "ready" && !featured ? (
          <div className="rounded-xl border border-[#E8ECF2] bg-white p-6 text-[14px] text-[#475569]">
            No published articles yet. Admin dashboard se news publish karo, phir yaha dikhega.
          </div>
        ) : null}

        {featured ? (
          <section className="relative overflow-hidden rounded-2xl">
            <Link href={`/india/news/article?slug=${encodeURIComponent(String(featured.slug ?? ""))}`} className="block">
              <div className="relative aspect-21/9 min-h-[280px] bg-[#EEF2F7]">
                {String(featured?.cover_image_url ?? "").trim() ? (
                  <Image
                    src={String(featured.cover_image_url)}
                    alt=""
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                  />
                ) : null}
                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                  <p className="text-[12px] font-bold uppercase tracking-wide text-white/80">Featured</p>
                  <h2 className="mt-2 max-w-3xl text-[24px] font-bold leading-tight text-white md:text-[30px]">
                    {String(featured.title ?? "")}
                  </h2>
                  <p className="mt-2 text-[14px] text-white/85">
                    {fmtDate(featured?.published_at) || fmtDate(featured?.created_at)}
                  </p>
                  <div className="mt-5 inline-flex rounded-xl bg-[#216BFF] px-6 py-2.5 text-[14px] font-bold text-white">
                    Read more
                  </div>
                </div>
              </div>
            </Link>
          </section>
        ) : null}

        {rest.length ? (
          <>
            <h2 className="mt-12 text-[22px] font-bold text-[#0f294a]">Latest articles</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {rest.map((a) => (
                <ArticleCard key={a.slug || a.id} a={a} />
              ))}
            </div>
          </>
        ) : null}
      </main>
    </>
  );
}

