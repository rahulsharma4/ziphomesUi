"use client";

import Link from "next/link";
import { propertyCtaPrimary, propertyCtaSecondary } from "@/features/ui/propertyCtaStyles";

export default function ListingEmptyState({ mode = "sale" }) {
  const isRent = mode === "rent";
  const browseHref = isRent ? "/india/rent/flats" : "/india/sale/flats-apartments";

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white px-6 py-14 text-center shadow-[0_10px_36px_rgba(15,23,42,0.08)] ring-1 ring-black/[0.05] transition hover:shadow-[0_14px_44px_rgba(15,23,42,0.1)] sm:px-10">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EFF6FF] text-[#216BFF]">
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <h3 className="mt-6 text-[20px] font-bold text-[#111827]">No results found</h3>
      <p className="mx-auto mt-2 max-w-[420px] text-[15px] leading-relaxed text-[#6B7280]">
        Try widening your budget, choosing another locality, or clearing a few filters — new listings are added every day.
      </p>
      <p className="mx-auto mt-4 max-w-[400px] text-[14px] text-[#9CA3AF]">
        Tip: start with city + BHK, then narrow by price band.
      </p>
      <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Link href={browseHref} className={`${propertyCtaPrimary} sm:min-w-[220px] sm:flex-none`}>
          Browse popular categories
        </Link>
        <Link
          href="/india/explore/neighbourhoods"
          className={`${propertyCtaSecondary} sm:min-w-[220px] sm:flex-none`}
        >
          Explore neighbourhoods
        </Link>
      </div>
    </div>
  );
}
