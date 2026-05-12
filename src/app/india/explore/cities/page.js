import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import ListingBrowseJsonLd from "@/features/listings/components/ListingBrowseJsonLd";

export const dynamic = "force-static";

const CANONICAL_PATH = "/india/explore/cities";
const PAGE_TITLE = "Browse properties by city | Ziphomz";
const PAGE_DESC =
  "Cities with active approved listings on Ziphomz — jump straight into sale or rent results filtered by city.";

export async function generateMetadata() {
  return {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    alternates: { canonical: CANONICAL_PATH },
    openGraph: {
      title: PAGE_TITLE,
      description: PAGE_DESC,
      url: CANONICAL_PATH,
    },
  };
}

async function fetchCities() {
  const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:6001";
  const api = String(apiBase).replace(/\/$/, "");
  try {
    const res = await fetch(`${api}/api/catalog/cities?limit=80`, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    const payload = json && typeof json === "object" && "data" in json ? json.data : json;
    const rows = Array.isArray(payload?.cities) ? payload.cities : [];
    return rows.map((r) => ({
      slug: r.slug != null ? String(r.slug).trim() : "",
      name: r.name != null ? String(r.name).trim() : "",
      listing_count: Number(r.listing_count) || 0,
    }));
  } catch {
    return [];
  }
}

export default async function ExploreCitiesPage() {
  const cities = await fetchCities();

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <ListingBrowseJsonLd path={CANONICAL_PATH} name="Browse properties by city" description={PAGE_DESC} />
      <HomeHeader />
      <section className="border-b border-[#E8ECF2] bg-[#F8FAFC] py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav className="text-[13px] font-semibold text-[#64748B]" aria-label="Breadcrumb">
            <Link href="/india/explore" className="hover:text-[#216BFF] hover:underline">
              Explore
            </Link>
            <span className="mx-1.5 text-[#CBD5E1]">/</span>
            <span className="text-[#334155]">Cities</span>
          </nav>
          <h1 className="mt-4 text-[30px] font-bold tracking-tight text-[#0f294a] md:text-[36px]">Browse by city</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#64748B]">{PAGE_DESC}</p>
          <p className="mt-2 text-[13px] font-semibold text-[#94A3B8]">
            Data updates when listings are approved. Empty until your catalogue has city names filled in.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        {cities.length === 0 ? (
          <div className="rounded-2xl border border-[#E8ECF2] bg-[#FAFBFC] p-8 text-center">
            <p className="text-[15px] font-semibold text-[#475569]">No cities yet.</p>
            <p className="mt-2 text-[14px] text-[#64748B]">
              Run your backend during build with approved listings, or open this page in dev with live API — cities appear
              automatically from the database.
            </p>
            <Link
              href="/india/sale"
              className="mt-6 inline-flex rounded-xl bg-[#216BFF] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#1857d4]"
            >
              Browse all sale listings
            </Link>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cities
              .filter((c) => Boolean(c.name))
              .map((c) => {
                const q = encodeURIComponent(c.name);
                return (
                  <li
                    key={c.slug || c.name}
                    className="flex flex-col justify-between rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm ring-1 ring-black/4"
                  >
                    <div>
                      <p className="text-[17px] font-extrabold text-[#0f172a]">{c.name}</p>
                      <p className="mt-1 text-[12px] font-semibold text-[#64748B]">
                        {c.listing_count} approved listing{c.listing_count === 1 ? "" : "s"}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link
                        href={`/india/sale?city=${q}`}
                        className="inline-flex min-w-[100px] flex-1 items-center justify-center rounded-xl bg-[#EFF6FF] px-3 py-2 text-[13px] font-bold text-[#1D4ED8] hover:bg-[#DBEAFE]"
                      >
                        Sale
                      </Link>
                      <Link
                        href={`/india/rent?city=${q}`}
                        className="inline-flex min-w-[100px] flex-1 items-center justify-center rounded-xl bg-[#F0FDF4] px-3 py-2 text-[13px] font-bold text-[#15803D] hover:bg-[#DCFCE7]"
                      >
                        Rent
                      </Link>
                    </div>
                  </li>
                );
              })}
          </ul>
        )}

        <p className="mt-10 text-center text-[13px] font-semibold text-[#64748B]">
          <Link href="/india/explore/neighbourhoods" className="text-[#216BFF] hover:underline">
            Neighbourhood guides
          </Link>
          <span className="mx-2 text-[#CBD5E1]">·</span>
          <Link href="/india/explore" className="text-[#216BFF] hover:underline">
            Explore hub
          </Link>
        </p>
      </main>
      <HomeFooter />
    </div>
  );
}
