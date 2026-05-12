"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { KEYWORD_LISTINGS, KEYWORD_TABS } from "@/features/home/data/homeData";
import HomeSectionTitle from "./HomeSectionTitle";

export default function HomeKeywords() {
  const [tab, setTab] = useState(0);

  return (
    <section className="border-t border-[#EEF1F5] bg-white py-7 md:py-8">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <HomeSectionTitle
          title="Find your home by keywords"
          actionLabel="See all"
          href="/india/sale"
        />
        <div className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-none sm:flex-wrap sm:overflow-visible">
          {KEYWORD_TABS.map((k, i) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(i)}
              className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                tab === i
                  ? "bg-[#216BFF] text-white shadow-sm"
                  : "bg-white text-[#374151] ring-1 ring-[#E5E7EB] hover:ring-[#216BFF]/35 hover:text-[#216BFF]"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {KEYWORD_LISTINGS.map((item) => (
            <Link
              key={item.title}
              href={item.type?.toLowerCase()?.includes("rent") ? "/india/rent" : "/india/sale"}
              className="group flex gap-3 overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-2.5 shadow-sm ring-1 ring-black/[0.03] transition hover:-translate-y-0.5 hover:shadow-md hover:ring-[#216BFF]/12"
            >
              <div className="relative h-[96px] w-[112px] shrink-0 overflow-hidden rounded-lg bg-[#E8ECF2]">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover object-center transition duration-300 group-hover:scale-[1.04]"
                  sizes="112px"
                />
              </div>
              <div className="min-w-0 flex-1 py-1 pr-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#94A3B8]">
                  {item.type}
                </p>
                <p className="text-[15px] font-extrabold text-[#216BFF]">
                  {item.price}
                </p>
                <p className="line-clamp-2 text-[14px] font-semibold leading-snug text-[#1a1a1a] group-hover:text-[#216BFF]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[12px] text-[#64748B]">{item.specs}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
