import ListingDetailClient from "./ListingDetailClient";

/**
 * `output: "export"` requires either prerendered params or `revalidate === 0` for dynamic routes.
 * Real slugs are loaded client-side at runtime; this value only satisfies the static export build.
 */
export const revalidate = 0;

export async function generateStaticParams() {
  // For static export, Next needs this function for dynamic segments.
  // In dev, we can fetch slugs from the backend; if backend isn't available, fall back to none.
  try {
    const base = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:6001";
    const baseUrl = String(base).endsWith("/") ? String(base).slice(0, -1) : String(base);
    const res = await fetch(`${baseUrl}/api/properties?page=1&limit=50`, {
      // Ensure we don't cache during build/dev.
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    const rows = Array.isArray(json?.data?.properties) ? json.data.properties : Array.isArray(json?.properties) ? json.properties : [];
    const slugs = rows
      .map((p) => (p && p.slug != null ? String(p.slug).trim() : ""))
      .filter(Boolean);
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export default function ListingPage() {
  return <ListingDetailClient />;
}
