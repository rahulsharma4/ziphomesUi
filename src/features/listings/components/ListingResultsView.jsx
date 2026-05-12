"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { apiGet, apiPost } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { useAuth } from "@/context/AuthContext";
import {
  getRentCategoryMeta,
  getSaleCategoryMeta,
  backendTypeForCategory,
} from "../config/listingCategoryMeta";
import ListingBrowseHero from "./ListingBrowseHero";
import ListingEmptyState from "./ListingEmptyState";
import ListingExploreFooter from "./ListingExploreFooter";
import ListingResultCard from "./ListingResultCard";
import SaleFilterBar from "./SaleFilterBar";
import SalePagination from "./SalePagination";
import SaleSidebar from "./SaleSidebar";

const ListingMapPanel = dynamic(() => import("./ListingMapPanel"), { ssr: false });

const AREA_CHIPS = [
  "All India",
  "Mumbai",
  "Delhi NCR",
  "Bangalore",
  "Hyderabad",
  "Near metro",
  "New listings",
];

const PAGE_LIMIT = 10;

function filtersFromSearchParams(searchParams) {
  return {
    city: searchParams.get("city") ?? "",
    locality: searchParams.get("locality") ?? "",
    min_price: searchParams.get("min_price") ?? "",
    max_price: searchParams.get("max_price") ?? "",
    bhk: searchParams.get("bhk") ?? "",
    type: searchParams.get("type") ?? "",
    min_bathrooms: searchParams.get("min_bathrooms") ?? "",
    min_parking: searchParams.get("min_parking") ?? "",
    facing: searchParams.get("facing") ?? "",
    max_age_years: searchParams.get("max_age_years") ?? "",
    min_area: searchParams.get("min_area") ?? "",
    max_area: searchParams.get("max_area") ?? "",
  };
}

function sortFromSearchParams(searchParams) {
  const raw = searchParams.get("sort");
  const s = raw != null ? String(raw).trim().toLowerCase() : "";
  if (s === "price-low" || s === "price-high" || s === "newest") return s;
  return "newest";
}

function buildPropertiesApiPath(searchParams, limit, mode, categorySlug) {
  const p = new URLSearchParams();
  const pageRaw = searchParams.get("page_num");
  const page = parseInt(String(pageRaw ?? "1"), 10);
  p.set("page", String(Number.isFinite(page) && page >= 1 ? page : 1));
  p.set("limit", String(limit));
  if (mode === "rent") p.set("listing_type", "rent");
  if (mode === "sale") p.set("listing_type", "sale");

  const sort = sortFromSearchParams(searchParams);
  if (sort) p.set("sort", sort);

  const city = searchParams.get("city");
  if (city != null && String(city).trim() !== "") p.set("city", String(city).trim());
  const locality = searchParams.get("locality");
  if (locality != null && String(locality).trim() !== "") p.set("locality", String(locality).trim());
  const type = searchParams.get("type");
  if (type != null && String(type).trim() !== "") {
    p.set("type", String(type).trim().toLowerCase());
  } else {
    const mapped = backendTypeForCategory(mode, categorySlug);
    if (mapped) p.set("type", mapped);
  }
  const bhk = searchParams.get("bhk");
  if (bhk != null && String(bhk).trim() !== "") p.set("bhk", String(bhk).trim());
  const minP = searchParams.get("min_price");
  if (minP != null && String(minP).trim() !== "") p.set("min_price", String(minP).trim());
  const maxP = searchParams.get("max_price");
  if (maxP != null && String(maxP).trim() !== "") p.set("max_price", String(maxP).trim());

  const minBath = searchParams.get("min_bathrooms");
  if (minBath != null && String(minBath).trim() !== "") p.set("min_bathrooms", String(minBath).trim());
  const minPark = searchParams.get("min_parking");
  if (minPark != null && String(minPark).trim() !== "") p.set("min_parking", String(minPark).trim());
  const facing = searchParams.get("facing");
  if (facing != null && String(facing).trim() !== "") p.set("facing", String(facing).trim());
  const maxAge = searchParams.get("max_age_years");
  if (maxAge != null && String(maxAge).trim() !== "") p.set("max_age_years", String(maxAge).trim());
  const minA = searchParams.get("min_area");
  if (minA != null && String(minA).trim() !== "") p.set("min_area", String(minA).trim());
  const maxA = searchParams.get("max_area");
  if (maxA != null && String(maxA).trim() !== "") p.set("max_area", String(maxA).trim());

  return `/api/properties?${p.toString()}`;
}

function buildPaginationQueryString(searchParams, baseQuery) {
  const parts = [baseQuery];
  const keys = [
    "city",
    "type",
    "bhk",
    "min_price",
    "max_price",
    "locality",
    "sort",
    "min_bathrooms",
    "min_parking",
    "facing",
    "max_age_years",
    "min_area",
    "max_area",
  ];
  for (const k of keys) {
    const v = searchParams.get(k);
    if (v != null && String(v).trim() !== "") {
      parts.push(`${encodeURIComponent(k)}=${encodeURIComponent(String(v).trim())}`);
    }
  }
  return parts.join("&");
}

function formatPriceInr(price) {
  const n = Number(price);
  if (!Number.isFinite(n)) return "₹—";
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

function mapPropertyToListingCard(p) {
  const bhk = p.bhk != null ? Number(p.bhk) : 0;
  const unit = p.area_unit ?? "sqft";
  const areaDisplay = `${Number(p.area)} ${unit}`;
  const typeRaw = (p.type && String(p.type)) || "flat";
  const propertyType = typeRaw.charAt(0).toUpperCase() + typeRaw.slice(1);

  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    cardTitle: p.title,
    priceDisplay: formatPriceInr(p.price),
    city: p.city,
    locality: p.locality,
    district: `${p.city} · ${p.locality}`,
    address: `${p.locality}, ${p.city}`,
    beds: bhk,
    bhkLabel: bhk ? `${bhk} BHK` : "—",
    sqft: areaDisplay,
    areaDisplay,
    propertyType,
    latitude: p.latitude,
    longitude: p.longitude,
    images: p.cover_image ? [p.cover_image] : [],
    badges: [],
    agent: { name: "Listed on Ziphomz", initials: "Z" },
  };
}

export default function ListingResultsView({
  mode = "sale",
  categorySlug = null,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { hydrated, isAuthenticated } = useAuth();
  const view = useMemo(() => (searchParams.get("view") === "map" ? "map" : "list"), [searchParams]);
  const sort = useMemo(() => sortFromSearchParams(searchParams), [searchParams]);
  const pageNum = useMemo(() => {
    const raw = searchParams.get("page_num");
    const n = parseInt(String(raw ?? "1"), 10);
    return Number.isFinite(n) && n >= 1 ? n : 1;
  }, [searchParams]);

  const isRent = mode === "rent";
  const [saleFilterDraft, setSaleFilterDraft] = useState(() => filtersFromSearchParams(searchParams));

  useEffect(() => {
    setSaleFilterDraft(filtersFromSearchParams(searchParams));
  }, [mode, searchParams]);

  const handleSaleFilterChange = useCallback((key, value) => {
    setSaleFilterDraft((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSaleApply = useCallback(() => {
    const q = new URLSearchParams();
    q.set("page_num", "1");
    const d = saleFilterDraft;
    if (d.city) q.set("city", d.city);
    if (d.locality) q.set("locality", d.locality);
    if (d.min_price) q.set("min_price", d.min_price);
    if (d.max_price) q.set("max_price", d.max_price);
    if (d.bhk) q.set("bhk", d.bhk);
    if (d.type) q.set("type", d.type);
    if (d.min_bathrooms) q.set("min_bathrooms", d.min_bathrooms);
    if (d.min_parking) q.set("min_parking", d.min_parking);
    if (d.facing) q.set("facing", d.facing);
    if (d.max_age_years) q.set("max_age_years", d.max_age_years);
    if (d.min_area) q.set("min_area", d.min_area);
    if (d.max_area) q.set("max_area", d.max_area);
    q.set("sort", sortFromSearchParams(searchParams));
    router.push(`${pathname}?${q.toString()}`);
  }, [pathname, router, saleFilterDraft, searchParams]);

  const handleSortChange = useCallback(
    (e) => {
      const nextSort = e?.target?.value != null ? String(e.target.value) : "newest";
      const q = new URLSearchParams(searchParams.toString());
      q.set("sort", nextSort);
      q.set("page_num", "1");
      router.push(`${pathname}?${q.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const handleSaleReset = useCallback(() => {
    router.push(pathname);
  }, [pathname, router]);

  const [saleApi, setSaleApi] = useState(() => ({
    status: mode === "sale" ? "loading" : "idle",
    properties: [],
    total: 0,
    totalPages: 1,
    message: "",
  }));

  const [rentApi, setRentApi] = useState(() => ({
    status: mode === "rent" ? "loading" : "idle",
    properties: [],
    total: 0,
    totalPages: 1,
    message: "",
  }));

  useEffect(() => {
    if (mode !== "sale") return undefined;
    let cancelled = false;
    const controller = new AbortController();
    setSaleApi((s) => ({
      ...s,
      status: "loading",
      message: "",
    }));
    const path = buildPropertiesApiPath(searchParams, PAGE_LIMIT, "sale", categorySlug);
    apiGet(path, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        setSaleApi({
          status: "success",
          properties: data?.properties ?? [],
          total: data?.total ?? 0,
          totalPages: Math.max(1, data?.totalPages ?? 1),
          message: "",
        });
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setSaleApi({
          status: "error",
          properties: [],
          total: 0,
          totalPages: 1,
          message: getErrorMessage(err),
        });
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [categorySlug, mode, searchParams]);

  useEffect(() => {
    if (mode !== "rent") return undefined;
    let cancelled = false;
    const controller = new AbortController();
    setRentApi((s) => ({
      ...s,
      status: "loading",
      message: "",
    }));
    const path = buildPropertiesApiPath(searchParams, PAGE_LIMIT, "rent", categorySlug);
    apiGet(path, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        setRentApi({
          status: "success",
          properties: data?.properties ?? [],
          total: data?.total ?? 0,
          totalPages: Math.max(1, data?.totalPages ?? 1),
          message: "",
        });
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setRentApi({
          status: "error",
          properties: [],
          total: 0,
          totalPages: 1,
          message: getErrorMessage(err),
        });
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [categorySlug, mode, searchParams]);

  useEffect(() => {
    if (!hydrated || !isAuthenticated) return undefined;
    if (!pathname.startsWith("/india/sale") && !pathname.startsWith("/india/rent")) return undefined;

    const saleOk = mode === "sale" && saleApi.status === "success";
    const rentOk = mode === "rent" && rentApi.status === "success";
    if (!saleOk && !rentOk) return undefined;

    const qs = searchParams.toString();
    const url = qs ? `${pathname}?${qs}` : pathname;

    const timer = window.setTimeout(() => {
      apiPost("/api/activity/recent-searches", {
        url,
        meta: {
          mode: mode === "rent" ? "rent" : "sale",
          ...(categorySlug ? { category: categorySlug } : {}),
        },
      }).catch(() => {});
    }, 600);

    return () => window.clearTimeout(timer);
  }, [
    hydrated,
    isAuthenticated,
    pathname,
    searchParams,
    mode,
    categorySlug,
    saleApi.status,
    rentApi.status,
  ]);

  const totalCount = isRent
    ? rentApi.status === "success"
      ? rentApi.total
      : 0
    : saleApi.status === "success"
      ? saleApi.total
      : 0;

  const meta =
    categorySlug != null
      ? isRent
        ? getRentCategoryMeta(categorySlug)
        : getSaleCategoryMeta(categorySlug)
      : null;

  const headline = meta
    ? meta.headline(totalCount)
    : isRent
      ? `${totalCount.toLocaleString()} residential properties for rent in India`
      : `${totalCount.toLocaleString()} residential properties for sale in India`;

  const segmentLabel = meta?.segmentLabel ?? "Residential";

  const basePath =
    categorySlug != null
      ? `/india/${isRent ? "rent" : "sale"}/${categorySlug}`
      : `/india/${isRent ? "rent" : "sale"}`;

  const saveSearchDisabled = !hydrated || !isAuthenticated;
  const saveSearchTitle = saveSearchDisabled ? "Log in to save searches" : "";

  const onSaveSearch = useCallback(async () => {
    if (saveSearchDisabled) return;
    try {
      const qs = searchParams.toString();
      const url = `${basePath}${qs ? `?${qs}` : ""}`;
      const filters = filtersFromSearchParams(searchParams);
      const typeLabel = filters.type ? String(filters.type) : segmentLabel;
      const city = filters.city ? String(filters.city) : "";
      const labelParts = [typeLabel, city].filter(Boolean);
      const label =
        labelParts.length > 0 ? labelParts.join(" • ") : `Saved search (${isRent ? "Rent" : "Buy"})`;
      await apiPost("/api/activity/saved-searches", {
        label,
        url,
        meta: { mode: isRent ? "rent" : "sale", categorySlug, filters },
      });
    } catch {
      // Best-effort; don't block browsing.
    }
  }, [basePath, categorySlug, isRent, saveSearchDisabled, searchParams, segmentLabel]);

  const finderAnchor = isRent && categorySlug == null;

  const handleViewChange = useCallback(
    (next) => {
      const v = next === "map" ? "map" : "list";
      const q = new URLSearchParams(searchParams.toString());
      if (v === "map") q.set("view", "map");
      else q.delete("view");
      router.push(`${pathname}?${q.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const paginationQuery = useMemo(
    () =>
      buildPaginationQueryString(searchParams, `listing_type=${isRent ? "rent" : "sale"}`),
    [isRent, searchParams],
  );

  const totalPages = useMemo(() => {
    if (isRent && mode === "rent" && rentApi.status === "success") return rentApi.totalPages;
    if (isRent && mode === "rent") return 1;
    if (mode === "sale" && saleApi.status === "success") {
      return saleApi.totalPages;
    }
    if (mode === "sale") {
      return 1;
    }
    return 1;
  }, [isRent, mode, rentApi.status, rentApi.totalPages, saleApi.status, saleApi.totalPages]);

  const page = Math.min(pageNum, totalPages);

  const listings = useMemo(() => {
    if (isRent) {
      if (mode === "rent" && rentApi.status === "success") {
        return (rentApi.properties ?? []).map(mapPropertyToListingCard);
      }
      return [];
    }
    if (mode === "sale") {
      if (saleApi.status === "success") {
        return (saleApi.properties ?? []).map(mapPropertyToListingCard);
      }
      return [];
    }
    return [];
  }, [isRent, mode, rentApi.status, rentApi.properties, saleApi.status, saleApi.properties]);

  const openFromMap = useCallback(
    (p) => {
      const segment = p?.slug ? String(p.slug) : p?.id;
      if (!segment) return;
      router.push(`/india/listing/${encodeURIComponent(String(segment))}`);
    },
    [router],
  );

  const heroTitle = meta
    ? isRent
      ? `${meta.segmentLabel} rentals in India`
      : `${meta.segmentLabel} for sale in India`
    : isRent
      ? "Homes for rent in India"
      : "Properties for sale in India";

  const heroSubtitle = isRent
    ? "Browse flats, rooms, PG, and houses — filter by budget, beds, and locality. Chat with listing agents on Ziphomz."
    : "Discover apartments, villas, plots, and builder floors with rich photos and clear pricing cues.";

  return (
    <>
      <ListingBrowseHero mode={mode} title={heroTitle} subtitle={heroSubtitle} />
      <SaleFilterBar
        mode={mode}
        segmentLabel={segmentLabel}
        finderAnchor={finderAnchor}
        view={view}
        onViewChange={handleViewChange}
        onSaveSearch={onSaveSearch}
        saveDisabled={saveSearchDisabled}
        saveTitle={saveSearchTitle}
        saleFilters={saleFilterDraft}
        onSaleFilterChange={handleSaleFilterChange}
        onSaleApply={handleSaleApply}
        onSaleReset={handleSaleReset}
      />

      <main className="min-h-screen bg-[#F4F6F9] pb-16 pt-0">
        <div className="mx-auto max-w-[1200px] px-4 py-5 sm:px-5 sm:py-6 lg:px-8">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] font-semibold text-[#94A3B8]">
              Save this search to view it later in{" "}
              <Link href="/search-history" className="font-bold text-[#64748B] hover:underline">
                Search history
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={onSaveSearch}
              disabled={saveSearchDisabled}
              title={saveSearchTitle}
              className="w-full rounded-xl border border-[#E8ECF2] bg-white px-4 py-2 text-[12px] font-extrabold text-[#216BFF] shadow-sm disabled:opacity-60 sm:w-auto"
            >
              Save search
            </button>
          </div>
          <div className="-mx-1 mb-5 flex gap-2 overflow-x-auto pb-1 sm:mx-0 sm:flex-wrap">
            {AREA_CHIPS.map((label) => (
              <button
                key={label}
                type="button"
                className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                  label === "All India"
                    ? "bg-[#216BFF] text-white shadow-md shadow-[#216BFF]/25"
                    : "border border-[#E5E7EB] bg-white text-[#475569] hover:border-[#216BFF]/35 hover:text-[#216BFF]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <h2 className="text-[18px] font-bold leading-snug text-[#111827] sm:text-[22px] md:text-[24px]">
                {headline}
              </h2>
              <p className="mt-1.5 text-[13px] font-medium text-[#6B7280] sm:text-[14px]">
                Page {page} of {totalPages} · Showing {listings.length} results on this page
              </p>
            </div>
            <label className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-2">
              <span className="text-[13px] font-semibold text-[#6B7280] sm:text-[14px]">Sort by</span>
              <select
                value={sort}
                onChange={handleSortChange}
                className="h-11 w-full min-w-0 rounded-xl border border-[#E5E7EB] bg-white px-3 text-[14px] font-semibold text-[#111827] shadow-sm outline-none focus:border-[#216BFF]/45 focus:ring-2 focus:ring-[#216BFF]/15 sm:h-10 sm:min-w-[200px] sm:w-auto"
              >
                <option value="price-low">Price — Low to High</option>
                <option value="price-high">Price — High to Low</option>
                <option value="newest">Newest first</option>
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:gap-8">
            <div className="min-w-0 flex-1">
              {view === "map" ? (
                <div className="mb-6 rounded-2xl border border-[#E8ECF2] bg-white shadow-sm ring-1 ring-black/4 lg:hidden">
                  <div className="relative aspect-4/3 w-full bg-linear-to-br from-[#BFDBFE] via-[#E0E7FF] to-[#F0F9FF]">
                    <div className="absolute inset-0 opacity-30">
                      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden>
                        <path
                          fill="currentColor"
                          className="text-[#216BFF]"
                          d="M40 220 L120 80 L200 140 L280 60 L360 180 L360 260 L40 260 Z"
                        />
                      </svg>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="rounded-full bg-white/90 px-4 py-2 text-[13px] font-bold text-[#216BFF] shadow-md">
                        Map preview
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-[#E8ECF2] p-3 text-center text-[12px] font-semibold text-[#64748B]">
                    Map view is a preview. Listing markers can be wired next.
                  </div>
                </div>
              ) : null}

              {view === "map" ? (
                <div className="mb-6 hidden lg:block">
                  <ListingMapPanel listings={listings} onOpenListing={openFromMap} />
                </div>
              ) : null}

              {!isRent && mode === "sale" && saleApi.status === "loading" ? (
                <p className="py-12 text-center text-[14px] font-medium text-[#6B7280]">
                  Loading listings…
                </p>
              ) : null}
              {!isRent && mode === "sale" && saleApi.status === "error" ? (
                <p className="py-12 text-center text-[14px] font-medium text-red-600" role="alert">
                  {saleApi.message}
                </p>
              ) : null}
              {isRent && mode === "rent" && rentApi.status === "loading" ? (
                <p className="py-12 text-center text-[14px] font-medium text-[#6B7280]">
                  Loading listings…
                </p>
              ) : null}
              {isRent && mode === "rent" && rentApi.status === "error" ? (
                <p className="py-12 text-center text-[14px] font-medium text-red-600" role="alert">
                  {rentApi.message}
                </p>
              ) : null}
              {((!isRent && mode === "sale" && (saleApi.status === "loading" || saleApi.status === "error")) ||
                (isRent && mode === "rent" && (rentApi.status === "loading" || rentApi.status === "error")))
                ? null
                : listings.length === 0
                  ? (
                      <ListingEmptyState mode={isRent ? "rent" : "sale"} />
                    )
                  : (
                      <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">
                        {listings.map((listing) => (
                          <ListingResultCard
                            key={listing.id}
                            listing={listing}
                            variant={isRent ? "rent" : "sale"}
                          />
                        ))}
                      </div>
                    )}
              {listings.length > 0 ? (
                <SalePagination
                  page={page}
                  totalPages={totalPages}
                  basePath={basePath}
                  query={paginationQuery}
                />
              ) : null}
            </div>
            {view === "map" ? null : <SaleSidebar mode={mode} />}
          </div>
        </div>

        <ListingExploreFooter mode={mode} />
      </main>
    </>
  );
}
