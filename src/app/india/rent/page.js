import { Suspense } from "react";
import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import ListingBrowseJsonLd from "@/features/listings/components/ListingBrowseJsonLd";
import ListingResultsView from "@/features/listings/components/ListingResultsView";

const PAGE_TITLE = "Residential properties for rent in India | Ziphomz";
const PAGE_DESC = "Browse flats, rooms, PG, and houses for rent on Ziphomz.";
const CANONICAL_PATH = "/india/rent";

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

function ListingsFallback() {
  return (
    <main className="min-h-[50vh] bg-[#F4F6F9] pt-8">
      <div className="mx-auto max-w-[1200px] px-4 text-center text-[14px] text-[#6B7280]">
        Loading listings…
      </div>
    </main>
  );
}

export default function IndiaRentPage() {
  return (
    <div className="min-h-screen bg-white text-[#1a1a1a]">
      <ListingBrowseJsonLd
        path={CANONICAL_PATH}
        name="Residential properties for rent in India"
        description={PAGE_DESC}
      />
      <HomeHeader />
      <Suspense fallback={<ListingsFallback />}>
        <ListingResultsView mode="rent" />
      </Suspense>

      <section id="finder" className="border-t border-[#E8ECF2] bg-[#F4F7F9] py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
            <div className="min-w-0">
              <h2 className="text-[26px] font-bold text-[#0f172a]">Home Finder Map</h2>
              <p className="mt-2 max-w-[60ch] text-[15px] text-[#64748B]">
                Explore rentals by location and budget. (Placeholder section — map interaction can be wired later.)
              </p>
              <div className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-sm">
                <div className="flex flex-wrap gap-2">
                  {["Near metro", "Pet friendly", "High floor", "Furnished", "Move-in now"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#E2E8F0] bg-[#FAFBFC] px-4 py-2 text-[12px] font-semibold text-[#475569]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              <div className="mt-5 rounded-xl bg-linear-to-br from-[#EFF6FF] to-white p-5">
                  <p className="text-[13px] font-bold text-[#1e40af]">Tip</p>
                  <p className="mt-1 text-[13px] text-[#475569]">
                    Start with a city, then pick a locality or price band.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      href="/india/explore/neighbourhoods"
                      className="rounded-lg bg-[#1e5af0] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#1a4fd4]"
                    >
                      Explore neighbourhoods
                    </Link>
                    <Link
                      href="/india/rent/flats"
                      className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-[13px] font-bold text-[#0f172a] hover:bg-[#F8FAFC]"
                    >
                      Browse flats for rent
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <aside className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm lg:sticky lg:top-24">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                Popular rental searches
              </p>
              <ul className="mt-4 space-y-2">
                {[
                  { label: "Flats for rent", href: "/india/rent/flats" },
                  { label: "Rooms / PG", href: "/india/rent/rooms-pg" },
                  { label: "Houses for rent", href: "/india/rent/houses" },
                ].map((x) => (
                  <li key={x.href}>
                    <Link
                      href={x.href}
                      className="block rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] px-4 py-3 text-[14px] font-semibold text-[#14205A] hover:bg-white hover:text-[#1e5af0]"
                    >
                      {x.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <HomeFooter />
    </div>
  );
}
