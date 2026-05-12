import Image from "next/image";
import { Suspense } from "react";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import NewsClient from "./NewsClient";

export const metadata = {
  title: "Property news & guides — Insider",
  description: "Market updates, new launches, and mortgage guides on Ziphomz Insider.",
};

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <HomeHeader />
      <section className="border-b border-[#E8ECF2] bg-[#FAFBFC]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:flex lg:items-end lg:justify-between lg:gap-8 lg:px-8 lg:py-12">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#216BFF]">Ziphomz Insider</p>
            <h1 className="mt-2 text-[34px] font-bold tracking-tight text-[#0f294a] md:text-[42px]">
              Property news
            </h1>
          </div>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#64748B] lg:mt-0">
            Data-backed stories, policy explainers, and neighbourhood guides — refreshed for India seekers.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <main className="mx-auto max-w-[1200px] px-4 py-12 text-[14px] text-[#64748B] sm:px-6 lg:px-8">
            Loading news…
          </main>
        }
      >
        <NewsClient />
      </Suspense>
      <HomeFooter />
    </div>
  );
}
