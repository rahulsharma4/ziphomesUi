"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { apiGet } from "@/lib/api";

const SALE_PRICE_MIN = [
  { label: "Min budget", value: "" },
  { label: "₹25 L", value: "2500000" },
  { label: "₹50 L", value: "5000000" },
  { label: "₹75 L", value: "7500000" },
  { label: "₹1 Cr", value: "10000000" },
  { label: "₹2 Cr", value: "20000000" },
];

const SALE_PRICE_MAX = [
  { label: "Max budget", value: "" },
  { label: "₹50 L", value: "5000000" },
  { label: "₹1 Cr", value: "10000000" },
  { label: "₹1.5 Cr", value: "15000000" },
  { label: "₹2 Cr", value: "20000000" },
  { label: "₹5 Cr", value: "50000000" },
];

const SALE_BHK = [
  { label: "BHK", value: "" },
  { label: "1 BHK", value: "1" },
  { label: "2 BHK", value: "2" },
  { label: "3 BHK", value: "3" },
  { label: "4+ BHK", value: "4" },
];

const SALE_TYPE = [
  { label: "Property type", value: "" },
  { label: "Flat", value: "flat" },
  { label: "House", value: "house" },
  { label: "Villa", value: "villa" },
  { label: "Builder floor", value: "builder_floor" },
  { label: "Plot", value: "plot" },
  { label: "Room / PG", value: "pg" },
];

const MIN_BATHROOMS = [
  { label: "Bathrooms", value: "" },
  { label: "1+", value: "1" },
  { label: "2+", value: "2" },
  { label: "3+", value: "3" },
  { label: "4+", value: "4" },
];

const MIN_PARKING = [
  { label: "Parking", value: "" },
  { label: "1+", value: "1" },
  { label: "2+", value: "2" },
  { label: "3+", value: "3" },
];

const FACING = [
  { label: "Facing", value: "" },
  { label: "North", value: "north" },
  { label: "South", value: "south" },
  { label: "East", value: "east" },
  { label: "West", value: "west" },
  { label: "North East", value: "north_east" },
  { label: "North West", value: "north_west" },
  { label: "South East", value: "south_east" },
  { label: "South West", value: "south_west" },
];

const MAX_AGE = [
  { label: "Max age", value: "" },
  { label: "0-1 yrs", value: "1" },
  { label: "0-5 yrs", value: "5" },
  { label: "0-10 yrs", value: "10" },
  { label: "0-20 yrs", value: "20" },
  { label: "Any", value: "" },
];

export default function SaleFilterBar({
  mode = "sale",
  segmentLabel = "Residential",
  finderAnchor = false,
  view = "list",
  onViewChange = null,
  onSaveSearch = null,
  saveDisabled = false,
  saveTitle = "",
  saleFilters = null,
  onSaleFilterChange = null,
  onSaleApply = null,
  onSaleReset = null,
}) {
  const isRent = mode === "rent";
  const base = `/india/${isRent ? "rent" : "sale"}`;
  const saleConnected = saleFilters != null && onSaleFilterChange && onSaleApply && onSaleReset;
  const controlsDisabled = !saleConnected;

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [catalogCities, setCatalogCities] = useState([]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    apiGet("/api/catalog/cities?limit=60", { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        const rows = Array.isArray(data?.cities) ? data.cities : [];
        const names = rows
          .map((x) => (x && x.name != null ? String(x.name).trim() : ""))
          .filter(Boolean);
        setCatalogCities(names);
      })
      .catch(() => {
        if (cancelled) return;
        setCatalogCities([]);
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const cityOptions = useMemo(() => {
    const fallback = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Gurugram"];
    const uniq = Array.from(new Set((catalogCities.length > 0 ? catalogCities : fallback).map((x) => String(x))));
    return ["Select city", ...uniq];
  }, [catalogCities]);
  const priceMinOptions = isRent
    ? ["Min rent", "₹10,000", "₹15,000", "₹25,000", "₹35,000", "₹50,000"]
    : ["Min budget", "₹25 L", "₹50 L", "₹75 L", "₹1 Cr", "₹2 Cr"];
  const priceMaxOptions = isRent
    ? ["Max rent", "₹25,000", "₹35,000", "₹50,000", "₹75,000", "₹1,00,000"]
    : ["Max budget", "₹50 L", "₹1 Cr", "₹1.5 Cr", "₹2 Cr", "₹5 Cr"];
  const bhkOptions = ["BHK", "1 BHK", "2 BHK", "3 BHK", "4+ BHK"];
  const propertyTypeOptions = ["Property type", "Flat", "House", "Villa", "Builder floor", "Plot", "Room / PG"];
  const searchValue = saleConnected ? String(saleFilters.locality || "") : "";

  const activeFilterCount = useMemo(() => {
    if (!saleConnected) return 0;
    const keys = [
      "city",
      "min_price",
      "max_price",
      "bhk",
      "type",
      "min_bathrooms",
      "min_parking",
      "facing",
      "max_age_years",
      "locality",
    ];
    let n = 0;
    for (const k of keys) {
      const v = saleFilters?.[k];
      if (v != null && String(v).trim() !== "") n += 1;
    }
    return n;
  }, [saleConnected, saleFilters]);

  useEffect(() => {
    if (!filtersOpen) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (window.scrollY > 220) setFiltersOpen(false);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [filtersOpen]);

  return (
    <div
      id={finderAnchor ? "finder" : undefined}
      className="sticky top-14 z-40 scroll-mt-14 border-b border-[#E8ECF2] bg-white/95 shadow-[0_6px_24px_rgba(15,23,42,0.07)] backdrop-blur-sm"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-2.5 sm:px-5 lg:px-8">
        <nav className="mb-2 flex flex-wrap items-center gap-x-1 gap-y-1 text-[12px] font-semibold sm:text-[13px]">
          <Link href="/" className="text-[#6B7280] transition hover:text-[#216BFF]">
            Home
          </Link>
          <span className="text-[#D1D5DB]">›</span>
          <Link href={base} className="text-[#6B7280] transition hover:text-[#216BFF]">
            India
          </Link>
          <span className="text-[#D1D5DB]">›</span>
          <span className="text-[#111827]">{isRent ? "For rent" : "For sale"}</span>
          <span className="text-[#D1D5DB]">›</span>
          <span className="text-[#111827]">{segmentLabel}</span>
        </nav>

        <div className="flex flex-col gap-2.5 sm:gap-3 lg:flex-row lg:items-center lg:gap-3">
          <div className="min-w-0 flex-1">
            <label htmlFor="srp-search" className="sr-only">
              Search listings
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
                  <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <input
                id="srp-search"
                type="search"
                placeholder="Search by city, locality, project, or address"
                disabled={controlsDisabled}
                title={controlsDisabled ? "Log in / open listings to search" : undefined}
                value={searchValue}
                onChange={(e) => {
                  if (!saleConnected) return;
                  onSaleFilterChange("locality", e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key !== "Enter") return;
                  if (!saleConnected) return;
                  e.preventDefault();
                  onSaleApply?.();
                }}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] pl-11 pr-3 text-[14px] font-medium text-[#111827] outline-none transition placeholder:font-normal placeholder:text-[#9CA3AF] focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </div>
          </div>

          <div className="flex w-full flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-stretch lg:w-auto lg:shrink-0">
            <button
              type="button"
              className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#374151] shadow-sm transition hover:border-[#216BFF]/40 hover:text-[#216BFF] sm:w-auto"
              onClick={() => setFiltersOpen((v) => !v)}
              aria-expanded={filtersOpen}
              aria-controls="srp-filters-panel"
            >
              <span>Filters</span>
              {activeFilterCount > 0 ? (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#EFF6FF] px-1.5 text-[11px] font-extrabold text-[#216BFF]">
                  {activeFilterCount}
                </span>
              ) : null}
              <svg
                className={`h-4 w-4 text-[#64748B] transition-transform ${filtersOpen ? "rotate-180" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M6 9l6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              disabled={saveDisabled}
              title={saveTitle}
              className="inline-flex h-10 w-full shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#374151] shadow-sm transition hover:border-[#216BFF]/40 hover:text-[#216BFF] sm:w-auto"
              onClick={onSaveSearch || undefined}
            >
              Save search
            </button>
            <div className="inline-flex h-10 w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-0.5 shadow-inner sm:w-auto">
              <button
                type="button"
                className={`flex-1 rounded-lg px-4 text-[13px] font-bold shadow-sm transition hover:bg-[#FAFBFC] sm:flex-none ${
                  view === "map" ? "bg-transparent text-[#64748B]" : "bg-white text-[#216BFF]"
                }`}
                onClick={() => onViewChange?.("list")}
              >
                List
              </button>
              <button
                type="button"
                className={`flex-1 rounded-lg px-4 text-[13px] font-bold transition hover:bg-white/60 sm:flex-none ${
                  view === "map" ? "bg-white text-[#216BFF] shadow-sm" : "bg-transparent text-[#64748B]"
                }`}
                onClick={() => onViewChange?.("map")}
              >
                Map
              </button>
            </div>
          </div>
        </div>

        <div
          id="srp-filters-panel"
          className={`mt-3 rounded-2xl border border-[#E8ECF2] bg-[#FAFBFC] shadow-[0_4px_20px_rgba(15,23,42,0.05)] ${
            filtersOpen ? "block" : "hidden"
          }`}
        >
          <div className="p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#64748B]">Filters</p>
              <button
                type="button"
                className="inline-flex h-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-3 text-[12px] font-semibold text-[#64748B] transition hover:text-[#216BFF]"
                onClick={() => setFiltersOpen(false)}
              >
                Close
              </button>
            </div>
          </div>

          <div className="max-h-[45vh] overflow-auto px-3.5 pb-3.5 sm:px-4 sm:pb-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">City</span>
              <select
                {...(saleConnected
                  ? {
                      value: saleFilters.city,
                      onChange: (e) => onSaleFilterChange("city", e.target.value),
                    }
                  : { defaultValue: "" })}
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#374151] shadow-sm outline-none focus:border-[#216BFF]/45 focus:ring-2 focus:ring-[#216BFF]/15 disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
              >
                {cityOptions.map((c) => (
                  <option key={c} value={c === "Select city" ? "" : c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-2 xl:col-span-1">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">Locality</span>
              <input
                type="text"
                placeholder="e.g. Andheri West, Whitefield"
                {...(saleConnected
                  ? {
                      value: saleFilters.locality,
                      onChange: (e) => onSaleFilterChange("locality", e.target.value),
                    }
                  : {})}
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-medium text-[#374151] shadow-sm outline-none placeholder:text-[#9CA3AF] focus:border-[#216BFF]/45 focus:ring-2 focus:ring-[#216BFF]/15 disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">Price min</span>
              <select
                {...(saleConnected
                  ? {
                      value: saleFilters.min_price,
                      onChange: (e) => onSaleFilterChange("min_price", e.target.value),
                    }
                  : { defaultValue: "" })}
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#374151] shadow-sm outline-none focus:border-[#216BFF]/45 disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
              >
                {(saleConnected ? SALE_PRICE_MIN : priceMinOptions.map((c) => ({ label: c, value: c.includes("Min") ? "" : c }))).map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">Price max</span>
              <select
                {...(saleConnected
                  ? {
                      value: saleFilters.max_price,
                      onChange: (e) => onSaleFilterChange("max_price", e.target.value),
                    }
                  : { defaultValue: "" })}
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#374151] shadow-sm outline-none focus:border-[#216BFF]/45 disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
              >
                {(saleConnected ? SALE_PRICE_MAX : priceMaxOptions.map((c) => ({ label: c, value: c.includes("Max") ? "" : c }))).map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">BHK</span>
              <select
                {...(saleConnected
                  ? {
                      value: saleFilters.bhk,
                      onChange: (e) => onSaleFilterChange("bhk", e.target.value),
                    }
                  : { defaultValue: "" })}
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#374151] shadow-sm outline-none focus:border-[#216BFF]/45 disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
              >
                {(saleConnected ? SALE_BHK : bhkOptions.map((c) => ({ label: c, value: c === "BHK" ? "" : c }))).map(
                  (opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ),
                )}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">Property type</span>
              <select
                {...(saleConnected
                  ? {
                      value: saleFilters.type,
                      onChange: (e) => onSaleFilterChange("type", e.target.value),
                    }
                  : { defaultValue: "" })}
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#374151] shadow-sm outline-none focus:border-[#216BFF]/45 disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
              >
                {(saleConnected
                  ? SALE_TYPE
                  : propertyTypeOptions.map((c) => ({
                      label: c,
                      value: c === "Property type" ? "" : c.toLowerCase(),
                    }))).map(
                  (opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ),
                )}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">Bathrooms</span>
              <select
                {...(saleConnected
                  ? {
                      value: saleFilters.min_bathrooms,
                      onChange: (e) => onSaleFilterChange("min_bathrooms", e.target.value),
                    }
                  : { defaultValue: "" })}
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#374151] shadow-sm outline-none focus:border-[#216BFF]/45 disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
              >
                {MIN_BATHROOMS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">Parking</span>
              <select
                {...(saleConnected
                  ? {
                      value: saleFilters.min_parking,
                      onChange: (e) => onSaleFilterChange("min_parking", e.target.value),
                    }
                  : { defaultValue: "" })}
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#374151] shadow-sm outline-none focus:border-[#216BFF]/45 disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
              >
                {MIN_PARKING.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">Facing</span>
              <select
                {...(saleConnected
                  ? {
                      value: saleFilters.facing,
                      onChange: (e) => onSaleFilterChange("facing", e.target.value),
                    }
                  : { defaultValue: "" })}
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#374151] shadow-sm outline-none focus:border-[#216BFF]/45 disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
              >
                {FACING.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">Property age</span>
              <select
                {...(saleConnected
                  ? {
                      value: saleFilters.max_age_years,
                      onChange: (e) => onSaleFilterChange("max_age_years", e.target.value),
                    }
                  : { defaultValue: "" })}
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#374151] shadow-sm outline-none focus:border-[#216BFF]/45 disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
              >
                {MAX_AGE.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#E8ECF2] pt-3">
              <button
                type="button"
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="inline-flex h-9 items-center rounded-xl bg-[#216BFF] px-4 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#1a5ae6] disabled:cursor-not-allowed disabled:bg-[#94A3B8]"
                onClick={saleConnected ? onSaleApply : undefined}
              >
                Apply filters
              </button>
              <button
                type="button"
                disabled={controlsDisabled}
                title={controlsDisabled ? "Coming soon" : undefined}
                className="inline-flex h-9 items-center rounded-xl border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#64748B] transition hover:bg-[#F9FAFB] disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]"
                onClick={saleConnected ? onSaleReset : undefined}
              >
                Reset
              </button>
              <span className="text-[12px] text-[#94A3B8]">
                {saleConnected ? "Filters update the listing results below." : "Filters are not wired."}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
