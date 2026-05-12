"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HERO_IMAGES } from "@/features/home/data/homeData";

const LISTING_TYPES = ["Buy", "Rent", "New Launches", "Commercial"];

const HERO_CITIES = [
  "Select city",
  "Mumbai",
  "Delhi NCR",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Pune",
];

const HERO_PROPERTY_TYPES = [
  "Property type",
  "Flat",
  "Villa",
  "Plot",
  "Independent house",
  "Builder floor",
  "Commercial",
];

function searchHref(listingType) {
  switch (listingType) {
    case "Rent":
      return "/india/rent?page_num=1&property_segments=residential&listing_type=rent";
    case "New Launches":
      return "/india/new-launches";
    case "Commercial":
      return "/india/commercial";
    default:
      return "/india/sale?page_num=1&property_segments=residential&rental_type=all";
  }
}

function IconSearch({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
      <path
        d="M16.5 16.5L21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HomeHero() {
  const [listingType, setListingType] = useState("Buy");

  return (
    <section
      className="relative w-full bg-white pb-6 pt-0 md:pb-8"
      aria-labelledby="hero-heading"
    >
      {/* Banner: fixed height box so next/image `fill` always has dimensions */}
      <div className="relative isolate w-full overflow-hidden bg-[#0f172a]">
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={HERO_IMAGES.background}
            alt="Bright modern home interior — browse similar listings on Ziphomz"
            fill
            priority
            fetchPriority="high"
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 z-1 bg-linear-to-b from-black/50 via-black/25 to-black/35"
          aria-hidden
        />
        <div className="relative z-10 mx-auto flex min-h-[168px] w-full max-w-[1000px] flex-col items-center px-4 pb-1 pt-8 text-center sm:min-h-[188px] sm:px-6 sm:pt-9 md:min-h-[200px] md:pt-10">
          <h1
            id="hero-heading"
            className="max-w-[22ch] text-balance text-[25px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)] sm:max-w-none sm:text-[32px] md:text-[38px]"
          >
            <span className="text-white">Find Your Ideal Home on </span>
            <span className="bg-linear-to-r from-cyan-200 via-sky-200 to-indigo-200 bg-clip-text text-transparent">
              Ziphomz
            </span>
          </h1>
        </div>
      </div>

      {/* Search card */}
      <div className="relative z-20 mx-auto -mt-10 w-full max-w-[980px] px-4 sm:-mt-11 sm:px-6">
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_18px_48px_rgba(15,23,42,0.14)] ring-1 ring-black/5">
          <div className="flex flex-wrap items-center gap-2 border-b border-[#EEF1F5] bg-[#FAFBFC] px-4 py-3">
            {LISTING_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setListingType(t)}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                  listingType === t
                    ? "bg-[#216BFF] text-white shadow-sm"
                    : "bg-white text-[#475569] ring-1 ring-[#E5E7EB] hover:ring-[#216BFF]/40"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3 xl:grid-cols-4 xl:items-end">
              <label className="block">
                <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">City</span>
                <select
                  defaultValue=""
                  aria-label="City"
                  className="h-12 w-full cursor-pointer rounded-xl border border-[#E5E7EB] bg-white px-3 text-[14px] font-semibold text-[#0f172a] outline-none transition focus:border-[#216BFF]/60 focus:ring-4 focus:ring-[#216BFF]/10"
                >
                  {HERO_CITIES.map((c) => (
                    <option key={c} value={c.startsWith("Select") ? "" : c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">Locality</span>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                    <IconSearch className="h-5 w-5" />
                  </span>
                  <input
                    id="hero-locality"
                    type="text"
                    placeholder="Area, project, or street"
                    className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-white pl-11 pr-3 text-[14px] font-medium text-[#0f172a] outline-none placeholder:text-[#9CA3AF] focus:border-[#216BFF]/60 focus:ring-4 focus:ring-[#216BFF]/10"
                  />
                </div>
              </label>
              <label className="block sm:col-span-2 xl:col-span-1">
                <span className="mb-1.5 block text-[12px] font-semibold text-[#475569]">Property type</span>
                <select
                  defaultValue=""
                  aria-label="Property type"
                  className="h-12 w-full cursor-pointer rounded-xl border border-[#E5E7EB] bg-white px-3 text-[14px] font-semibold text-[#0f172a] outline-none transition focus:border-[#216BFF]/60 focus:ring-4 focus:ring-[#216BFF]/10"
                >
                  {HERO_PROPERTY_TYPES.map((t) => (
                    <option key={t} value={t.startsWith("Property") ? "" : t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex sm:col-span-2 xl:col-span-1">
                <Link
                  href={searchHref(listingType)}
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#216BFF] px-6 text-[15px] font-bold text-white shadow-md shadow-[#216BFF]/22 transition hover:bg-[#1a5ae6] hover:shadow-lg hover:shadow-[#216BFF]/28"
                >
                  Search
                </Link>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { label: "For sale near me", href: "/india/sale" },
                { label: "For rent near me", href: "/india/rent" },
                { label: "New launches near me", href: "/india/new-launches" },
                { label: "Near metro", href: "/india/sale" },
                { label: "High floor", href: "/india/sale" },
              ].map((chip) => (
                <Link
                  key={chip.label}
                  href={chip.href}
                  className="rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 text-[12px] font-semibold text-[#475569] transition hover:border-[#216BFF]/35 hover:text-[#216BFF]"
                >
                  {chip.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
