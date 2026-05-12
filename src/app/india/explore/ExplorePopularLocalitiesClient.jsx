"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

const PLACEHOLDER_IMAGES = [
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=500&q=80",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&q=80",
  "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=500&q=80",
  "https://images.unsplash.com/photo-1600585152911-dfcbec067ce5?w=500&q=80",
  "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=500&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&q=80",
];

export default function ExplorePopularLocalitiesClient() {
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [rows, setRows] = useState([]);
  const controllerRef = useRef(null);

  useEffect(() => {
    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setStatus("loading");
    setError("");

    apiGet("/api/catalog/localities?limit=6", { signal: controller.signal })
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
  }, []);

  const cards = useMemo(() => {
    return rows
      .map((r, idx) => {
        const name = String(r?.name ?? "").trim();
        const city = String(r?.city ?? "").trim();
        if (!name || !city) return null;
        return {
          key: String(r?.slug ?? `${city}::${name}`),
          name,
          city,
          img: PLACEHOLDER_IMAGES[idx % PLACEHOLDER_IMAGES.length],
          href: `/india/sale?city=${encodeURIComponent(city)}&locality=${encodeURIComponent(name)}`,
        };
      })
      .filter(Boolean);
  }, [rows]);

  if (status === "error") {
    return <p className="mt-4 text-[13px] font-semibold text-[#EF4444]">{error}</p>;
  }

  return (
    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-6">
      {status === "loading" ? (
        <p className="col-span-full text-[14px] font-semibold text-[#64748B]">Loading popular localities…</p>
      ) : cards.length === 0 ? (
        <div className="col-span-full rounded-2xl border border-[#E8ECF2] bg-[#FAFBFC] p-6 text-[14px] font-medium text-[#64748B] ring-1 ring-black/4">
          No localities yet. Add approved listings with locality filled in.
        </div>
      ) : (
        cards.map((c, i) => (
          <Link key={c.key} href={c.href} className="group relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={c.img}
              alt=""
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="150px"
              priority={i < 2}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-black/10" />
            <span className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center text-[11px] font-bold uppercase tracking-wide text-white md:text-[12px]">
              <span>{c.name}</span>
              <span className="mt-0.5 text-[10px] font-semibold text-white/85 normal-case">{c.city}</span>
            </span>
          </Link>
        ))
      )}
    </div>
  );
}

