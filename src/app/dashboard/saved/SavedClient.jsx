"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardEmptyState from "@/features/dashboard/components/DashboardEmptyState";
import ListingResultCard from "@/features/listings/components/ListingResultCard";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";

async function fetchAllFavorites(signal) {
  const limit = 50;
  const first = await apiGet(`/api/favorites?page=1&limit=${limit}`, { signal });
  const firstRows = Array.isArray(first.properties) ? first.properties : [];
  const totalPages = Number(first.totalPages) || 1;
  const tp = Number.isFinite(totalPages) && totalPages >= 1 ? totalPages : 1;

  if (tp === 1) return firstRows;

  const promises = [];
  for (let i = 2; i <= tp; i += 1) {
    promises.push(apiGet(`/api/favorites?page=${i}&limit=${limit}`, { signal }));
  }
  const rest = await Promise.all(promises);
  const restRows = rest.flatMap((res) => (Array.isArray(res.properties) ? res.properties : []));
  return [...firstRows, ...restRows];
}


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
    images: p.cover_image ? [p.cover_image] : [],
    badges: [],
    agent: { name: "Listed on Ziphomz", initials: "Z" },
  };
}

export default function SavedClient() {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      const loc = typeof window !== "undefined" ? window.location : null;
      const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "";
      router.replace(buildLoginUrl({ next }));
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");
    setProperties([]);

    fetchAllFavorites(controller.signal)
      .then((data) => {
        if (cancelled) return;
        setProperties(data);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setErrorMessage(getErrorMessage(err));
        setStatus("error");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [hydrated, isAuthenticated, router]);

  const saved = useMemo(() => properties.map(mapPropertyToListingCard), [properties]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Saved Properties</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">Listings you have bookmarked.</p>
      </div>

      {status === "loading" ? (
        <p className="text-[14px] font-medium text-[#64748B]">Fetching data...</p>
      ) : status === "error" ? (
        <p className="text-[14px] font-medium text-[#EF4444]">{errorMessage}</p>
      ) : saved.length === 0 ? (
        <DashboardEmptyState variant="saved" />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">
          {saved.map((listing) => (
            <ListingResultCard
              key={listing.id}
              listing={listing}
              variant={String(listing?.listing_type || "").toLowerCase() === "rent" ? "rent" : "sale"}
            />
          ))}
        </div>
      )}
    </div>
  );
}

