import { RENT_CATEGORY_SLUGS, SALE_CATEGORY_SLUGS } from "@/features/listings/config/listingCategoryMeta";

// Required for `output: "export"` builds (static HTML export).
export const dynamic = "force-static";

function isoDate(d) {
  try {
    return new Date(d).toISOString();
  } catch {
    return undefined;
  }
}

export default async function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ziphomz.com";
  const base = String(siteUrl).replace(/\/$/, "");

  const now = isoDate(Date.now());

  const staticPaths = [
    "/",
    "/india/sale",
    ...SALE_CATEGORY_SLUGS.map((s) => `/india/sale/${s}`),
    "/india/rent",
    ...RENT_CATEGORY_SLUGS.map((s) => `/india/rent/${s}`),
    "/india/new-launches",
    "/india/explore",
    "/india/explore/cities",
    "/india/explore/neighbourhoods",
    "/india/explore/condos",
    "/india/commercial",
    "/india/news",
    "/india/tools",
    "/india/tools/eligibility-calculator",
    "/india/tools/stamp-duty-calculator",
    "/india/tools/tdsr-calculator",
    "/india/tools/msr-calculator",
    "/india/tools/affordability-calculator",
    "/india/tools/mortgage-calculator",
    "/india/tools/progressive-payments-calculator",
    "/india/sell",
    "/india/sell/property-value",
    "/india/sell/owner-listings",
    "/india/sell/advertise",
    "/find-agent",
    "/sitemap",
    "/about",
    "/careers",
    "/contact",
    "/help",
    "/terms",
    "/privacy",
    "/cookies",
    "/guides",
  ];

  const staticEntries = staticPaths.map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: p === "/" ? 1 : 0.6,
  }));

  // Dynamic listing slugs (best-effort; build should not fail if backend is down).
  let listingEntries = [];
  try {
    const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:6001";
    const api = String(apiBase).replace(/\/$/, "");
    const res = await fetch(`${api}/api/properties?page=1&limit=200`, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      const rows = Array.isArray(json?.data?.properties)
        ? json.data.properties
        : Array.isArray(json?.properties)
          ? json.properties
          : [];
      const slugs = rows
        .map((p) => (p && p.slug != null ? String(p.slug).trim() : ""))
        .filter(Boolean);
      listingEntries = slugs.map((slug) => ({
        url: `${base}/india/listing/${encodeURIComponent(slug)}`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.7,
      }));
    }
  } catch {
    listingEntries = [];
  }

  return [...staticEntries, ...listingEntries];
}

