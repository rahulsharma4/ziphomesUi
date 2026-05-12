"use client";

import { Suspense, useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ListingResultsView from "@/features/listings/components/ListingResultsView";

const COMMERCIAL_TYPES = [
  { label: "All", type: "" },
  { label: "Office", type: "office" },
  { label: "Retail", type: "retail" },
  { label: "Shop", type: "shop" },
  { label: "Warehouse", type: "warehouse" },
  { label: "Industrial", type: "industrial" },
  { label: "Coworking", type: "coworking" },
  { label: "Commercial plot", type: "commercial_plot" },
];

function ListingsFallback() {
  return (
    <main className="min-h-[40vh] bg-[#F4F6F9] pt-8">
      <div className="mx-auto max-w-[1200px] px-4 text-center text-[14px] text-[#6B7280]">
        Loading commercial listings…
      </div>
    </main>
  );
}

export default function CommercialResultsClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const mode = useMemo(() => {
    const raw = searchParams.get("listing_type");
    const s = raw != null ? String(raw).trim().toLowerCase() : "";
    return s === "rent" ? "rent" : "sale";
  }, [searchParams]);

  const activeType = useMemo(() => String(searchParams.get("type") ?? "").trim().toLowerCase(), [searchParams]);

  const setQuery = useCallback(
    (patch) => {
      const q = new URLSearchParams(searchParams);
      for (const [k, v] of Object.entries(patch)) {
        if (v == null || String(v).trim() === "") q.delete(k);
        else q.set(k, String(v));
      }
      // reset page when changing major filters
      q.set("page_num", "1");
      router.push(`${pathname}?${q.toString()}`);
    },
    [pathname, router, searchParams],
  );

  return (
    <>
      <section className="border-b border-[#E8ECF2] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 py-4">
            {["sale", "rent"].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setQuery({ listing_type: m })}
                className={
                  mode === m
                    ? "rounded-full bg-[#111827] px-4 py-2 text-[13px] font-extrabold text-white"
                    : "rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
                }
              >
                {m === "sale" ? "For Sale" : "For Rent"}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pb-5">
            {COMMERCIAL_TYPES.map((t) => {
              const isActive = (t.type || "") === (activeType || "");
              return (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => setQuery({ type: t.type || "" })}
                  className={
                    isActive
                      ? "rounded-full bg-[#EFF6FF] px-4 py-2 text-[13px] font-extrabold text-[#216BFF] ring-1 ring-[#216BFF]/20"
                      : "rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#475569] ring-1 ring-[#E5E7EB] hover:ring-[#216BFF]/30"
                  }
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <Suspense fallback={<ListingsFallback />}>
        <ListingResultsView mode={mode} categorySlug={null} />
      </Suspense>
    </>
  );
}

