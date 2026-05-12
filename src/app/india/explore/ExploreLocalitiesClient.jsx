"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function formatCount(n) {
  const x = Number(n);
  if (!Number.isFinite(x)) return "0";
  return x.toLocaleString("en-IN");
}

export default function ExploreLocalitiesClient() {
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [rows, setRows] = useState([]);
  const controllerRef = useRef(null);

  useEffect(() => {
    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setStatus("loading");
    setError("");

    const params = new URLSearchParams();
    params.set("limit", "120");
    if (city.trim()) params.set("city", city.trim());

    apiGet(`/api/catalog/localities?${params.toString()}`, { signal: controller.signal })
      .then((data) => {
        setRows(Array.isArray(data?.localities) ? data.localities : []);
        setStatus("ready");
      })
      .catch((e) => {
        if (e && e.name === "AbortError") return;
        setError(getErrorMessage(e));
        setRows([]);
        setStatus("error");
      });

    return () => controller.abort();
  }, [city]);

  const filtered = useMemo(() => {
    const query = String(q ?? "").trim().toLowerCase();
    if (!query) return rows;
    return rows.filter((r) => {
      const name = String(r?.name ?? "").toLowerCase();
      const c = String(r?.city ?? "").toLowerCase();
      return name.includes(query) || c.includes(query);
    });
  }, [q, rows]);

  return (
    <div className="mt-10">
      <div className="grid gap-3 rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm ring-1 ring-black/4 sm:grid-cols-3">
        <label className="flex flex-col gap-1 text-[12px] font-semibold text-[#64748B]">
          Search locality or city
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. Andheri"
            className="h-10 rounded-xl border border-[#E8ECF2] bg-white px-3 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#216BFF]/60"
          />
        </label>
        <label className="flex flex-col gap-1 text-[12px] font-semibold text-[#64748B]">
          City filter (optional)
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Mumbai"
            className="h-10 rounded-xl border border-[#E8ECF2] bg-white px-3 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#216BFF]/60"
          />
        </label>
        <button
          type="button"
          onClick={() => {
            setQ("");
            setCity("");
          }}
          className="h-10 self-end rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] px-4 text-[13px] font-extrabold text-[#111827] hover:bg-white"
        >
          Clear
        </button>
      </div>

      {status === "loading" ? <p className="mt-6 text-[14px] font-semibold text-[#64748B]">Loading localities…</p> : null}
      {status === "error" ? <p className="mt-6 text-[14px] font-semibold text-[#EF4444]">{error}</p> : null}

      {status === "ready" && filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-[#E8ECF2] bg-[#FAFBFC] p-8 text-center">
          <p className="text-[15px] font-semibold text-[#475569]">No localities found.</p>
          <p className="mt-2 text-[14px] text-[#64748B]">Add more approved listings with locality filled in.</p>
        </div>
      ) : null}

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((r) => {
          const name = String(r?.name ?? "").trim();
          const c = String(r?.city ?? "").trim();
          const saleCity = encodeURIComponent(c);
          const saleLoc = encodeURIComponent(name);
          return (
            <li
              key={String(r?.slug ?? `${c}::${name}`)}
              className="rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm ring-1 ring-black/4"
            >
              <p className="text-[16px] font-extrabold text-[#0f172a]">{name || "—"}</p>
              <p className="mt-1 text-[12px] font-semibold text-[#64748B]">
                {c ? `${c} • ` : ""}
                {formatCount(r?.listing_count)} approved listings
              </p>
              <div className="mt-4 flex gap-2">
                <Link
                  href={`/india/sale?city=${saleCity}&locality=${saleLoc}`}
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-[#EFF6FF] px-3 py-2 text-[13px] font-bold text-[#1D4ED8] hover:bg-[#DBEAFE]"
                >
                  Sale
                </Link>
                <Link
                  href={`/india/rent?city=${saleCity}&locality=${saleLoc}`}
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-[#F0FDF4] px-3 py-2 text-[13px] font-bold text-[#15803D] hover:bg-[#DCFCE7]"
                >
                  Rent
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

