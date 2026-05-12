"use client";

import { useEffect, useMemo, useState } from "react";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import ListingResultCard from "@/features/listings/components/ListingResultCard";

const PAGE_LIMIT = 10;

function formatPriceInr(price) {
  const n = Number(price);
  if (!Number.isFinite(n)) return "₹—";
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

function mapPropertyToListingCard(p) {
  const bhk = p?.bhk != null ? Number(p.bhk) : 0;
  const unit = p?.area_unit ?? "sqft";
  const areaDisplay = p?.area != null ? `${Number(p.area)} ${unit}` : "—";
  const typeRaw = (p?.type && String(p.type)) || "flat";
  const propertyType = typeRaw.charAt(0).toUpperCase() + typeRaw.slice(1);

  const city = p?.city != null ? String(p.city) : "";
  const locality = p?.locality != null ? String(p.locality) : "";

  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    cardTitle: p.title,
    priceDisplay: formatPriceInr(p.price),
    city,
    locality,
    district: [city, locality].filter(Boolean).join(" · "),
    address: [locality, city].filter(Boolean).join(", "),
    beds: bhk,
    bhkLabel: bhk ? `${bhk} BHK` : "—",
    sqft: areaDisplay,
    areaDisplay,
    propertyType,
    images: p.cover_image ? [p.cover_image] : [],
    badges: [{ label: "Owner", tone: "pink" }],
    agent: { name: "Owner listing", initials: "O" },
    latitude: p.latitude,
    longitude: p.longitude,
  };
}

export default function OwnerListingsBrowseClient() {
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [properties, setProperties] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [city, setCity] = useState("");
  const [locality, setLocality] = useState("");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");

    const p = new URLSearchParams();
    p.set("page", String(page));
    p.set("limit", String(PAGE_LIMIT));
    p.set("listing_type", "sale");
    p.set("sort", sort);
    if (city.trim()) p.set("city", city.trim());
    if (locality.trim()) p.set("locality", locality.trim());

    apiGet(`/api/properties?${p.toString()}`, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        const rows = Array.isArray(data?.properties) ? data.properties : [];
        const tp = Number(data?.totalPages);
        const nextTotalPages = Number.isFinite(tp) && tp >= 1 ? tp : 1;
        setProperties(rows);
        setTotalPages(nextTotalPages);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setProperties([]);
        setTotalPages(1);
        setErrorMessage(getErrorMessage(err));
        setStatus("error");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [page, city, locality, sort]);

  const cards = useMemo(() => {
    return properties.map((p) => ({
      key: String(p.id ?? Math.random()),
      listing: mapPropertyToListingCard(p),
    }));
  }, [properties]);

  return (
    <section className="mt-16" aria-label="Browse owner listings">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-[22px] font-bold text-[#0f294a]">Browse owner listings</h2>
          <p className="mt-1 text-[14px] text-[#64748B]">Live listings posted by owners (approved by admin).</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm ring-1 ring-black/4 sm:grid-cols-4">
        <label className="flex flex-col gap-1 text-[12px] font-semibold text-[#64748B]">
          City
          <input
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setPage(1);
            }}
            placeholder="e.g. Mumbai"
            className="h-10 rounded-xl border border-[#E8ECF2] bg-white px-3 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#216BFF]/60"
          />
        </label>
        <label className="flex flex-col gap-1 text-[12px] font-semibold text-[#64748B]">
          Locality
          <input
            value={locality}
            onChange={(e) => {
              setLocality(e.target.value);
              setPage(1);
            }}
            placeholder="e.g. Andheri"
            className="h-10 rounded-xl border border-[#E8ECF2] bg-white px-3 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#216BFF]/60"
          />
        </label>
        <label className="flex flex-col gap-1 text-[12px] font-semibold text-[#64748B]">
          Sort
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-xl border border-[#E8ECF2] bg-white px-3 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#216BFF]/60"
          >
            <option value="newest">Newest</option>
            <option value="price-low">Price (low → high)</option>
            <option value="price-high">Price (high → low)</option>
          </select>
        </label>
        <button
          type="button"
          onClick={() => {
            setCity("");
            setLocality("");
            setSort("newest");
            setPage(1);
          }}
          className="h-10 rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] px-4 text-[13px] font-extrabold text-[#111827] hover:bg-white"
        >
          Clear
        </button>
      </div>

      {status === "loading" ? (
        <p className="mt-6 text-[14px] font-medium text-[#64748B]">Loading listings…</p>
      ) : status === "error" ? (
        <p className="mt-6 text-[14px] font-semibold text-[#EF4444]">{errorMessage}</p>
      ) : cards.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-6 text-[14px] font-medium text-[#64748B] ring-1 ring-black/4">
          No owner listings match these filters yet.
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <ListingResultCard key={c.key} listing={c.listing} variant="sale" />
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="h-10 rounded-xl border border-[#E8ECF2] bg-white text-[13px] font-extrabold text-[#111827] disabled:opacity-60"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="h-10 rounded-xl border border-[#E8ECF2] bg-white text-[13px] font-extrabold text-[#111827] disabled:opacity-60"
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
}

