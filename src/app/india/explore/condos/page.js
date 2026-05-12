import Image from "next/image";
import { Suspense } from "react";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import CondosResultsClient from "./CondosResultsClient";

export const metadata = {
  title: "Apartments in India",
  description: "Discover apartments and new launches — browse by city and budget on Ziphomz.",
};

export default function ExploreCondosPage() {
  return (
    <div className="min-h-screen bg-white">
      <HomeHeader />
      <section className="relative min-h-[300px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=85"
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0f172a] via-[#0f172a]/60 to-transparent" />
        <div className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center px-4 py-16 text-center">
          <h1 className="text-[32px] font-bold text-white md:text-[42px]">Apartments across India</h1>
          <p className="mt-3 text-[16px] text-white/90">Search new launches and resale by city, locality, and budget.</p>
          <div className="mt-8 flex w-full max-w-[600px] flex-wrap justify-center gap-2 rounded-xl bg-white/15 p-1 backdrop-blur-sm">
            {["City", "Project name", "Metro / corridor"].map((t, i) => (
              <span
                key={t}
                className={`rounded-lg px-4 py-2 text-[13px] font-semibold ${i === 0 ? "bg-white text-[#216BFF]" : "text-white/90"}`}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-4 flex w-full max-w-[600px] gap-2 rounded-2xl bg-white p-2 shadow-xl">
            <input
              type="search"
              placeholder="Search apartments..."
              className="min-h-[48px] flex-1 rounded-xl border-0 bg-[#F8FAFC] px-4 text-[15px] outline-none"
            />
            <button type="button" className="rounded-xl bg-[#216BFF] px-6 font-bold text-white">
              Search
            </button>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <main className="min-h-[40vh] bg-[#F4F6F9] pt-8">
            <div className="mx-auto max-w-[1200px] px-4 text-center text-[14px] text-[#6B7280]">
              Loading apartments…
            </div>
          </main>
        }
      >
        <CondosResultsClient />
      </Suspense>
      <HomeFooter />
    </div>
  );
}
