"use client";

import { Suspense, useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ListingResultsView from "@/features/listings/components/ListingResultsView";

const CITY_TABS = [
  { label: "All", city: "" },
  { label: "Mumbai", city: "Mumbai" },
  { label: "Delhi NCR", city: "Delhi NCR" },
  { label: "Bangalore", city: "Bangalore" },
  { label: "Hyderabad", city: "Hyderabad" },
  { label: "Pune", city: "Pune" },
];

function ListingsFallback() {
  return (
    <main className="min-h-[40vh] bg-[#F4F6F9] pt-8">
      <div className="mx-auto max-w-[1200px] px-4 text-center text-[14px] text-[#6B7280]">
        Loading apartments…
      </div>
    </main>
  );
}

export default function CondosResultsClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const mode = useMemo(() => {
    const raw = searchParams.get("listing_type");
    const s = raw != null ? String(raw).trim().toLowerCase() : "";
    return s === "rent" ? "rent" : "sale";
  }, [searchParams]);

  const categorySlug = mode === "rent" ? "flats" : "flats-apartments";

  const activeCity = useMemo(() => String(searchParams.get("city") ?? "").trim(), [searchParams]);

  const setQuery = useCallback(
    (patch) => {
      const q = new URLSearchParams(searchParams);
      for (const [k, v] of Object.entries(patch)) {
        if (v == null || String(v).trim() === "") q.delete(k);
        else q.set(k, String(v));
      }
      q.set("page_num", "1");
      router.push(`${pathname}?${q.toString()}`);
    },
    [pathname, router, searchParams],
  );

  return (
    <>
      <section className="border-b border-[#E8ECF2] bg-[#FAFBFC] py-3">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-2 px-4">
          <button
            type="button"
            onClick={() => setQuery({ listing_type: "sale" })}
            className={
              mode === "sale"
                ? "rounded-full bg-[#111827] px-4 py-2 text-[13px] font-extrabold text-white"
                : "rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            }
          >
            For Sale
          </button>
          <button
            type="button"
            onClick={() => setQuery({ listing_type: "rent" })}
            className={
              mode === "rent"
                ? "rounded-full bg-[#111827] px-4 py-2 text-[13px] font-extrabold text-white"
                : "rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            }
          >
            For Rent
          </button>
        </div>

        <div className="mx-auto mt-3 flex max-w-[1200px] flex-wrap justify-center gap-2 px-4 pb-3">
          {CITY_TABS.map((t) => {
            const isActive = (t.city || "") === (activeCity || "");
            return (
              <button
                key={t.label}
                type="button"
                onClick={() => setQuery({ city: t.city || "" })}
                className={
                  isActive
                    ? "rounded-full bg-[#216BFF] px-4 py-2 text-[13px] font-extrabold text-white"
                    : "rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#64748B] ring-1 ring-[#E5E7EB]"
                }
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      <Suspense fallback={<ListingsFallback />}>
        <ListingResultsView mode={mode} categorySlug={categorySlug} />
      </Suspense>
    </>
  );
}

