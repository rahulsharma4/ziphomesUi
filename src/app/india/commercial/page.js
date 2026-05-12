import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import { NEWS_ARTICLES } from "@/features/marketing/data/marketingData";
import CommercialResultsClient from "./CommercialResultsClient";

export const metadata = {
  title: "Commercial property in India",
  description: "Offices, retail, shophouses, and industrial spaces for sale and rent on Ziphomz.",
};

const KEYWORD_TABS = [
  "Commercial for sale",
  "Commercial for rent",
  "Industrial for sale",
  "Industrial for rent",
];

export default function CommercialPage() {
  return (
    <div className="min-h-screen bg-white">
      <HomeHeader />
      <section className="relative min-h-[320px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=85"
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/92 to-[#1e3a5f]/80" />
        <div className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center px-4 py-16 text-center md:py-20">
          <h1 className="text-balance text-[30px] font-bold leading-tight text-white md:text-[40px]">
            Find your ideal <span className="text-[#93C5FD]">commercial property</span> on Ziphomz
          </h1>
          <div className="mt-6 flex flex-wrap justify-center gap-2 rounded-xl bg-white/10 p-1 backdrop-blur-md">
            {["Sale", "Rent", "Projects"].map((t, i) => (
              <button
                key={t}
                type="button"
                className={`rounded-lg px-5 py-2 text-[13px] font-bold ${
                  i === 0 ? "bg-white text-[#216BFF]" : "text-white/90"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-4 flex w-full max-w-[640px] flex-col gap-3 rounded-2xl bg-white p-3 shadow-xl sm:flex-row sm:items-center">
            <div className="relative min-h-[48px] flex-1 pl-10">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
                  <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <input
                type="search"
                placeholder="Location, building, or street"
                className="h-full w-full rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] py-3 pl-3 pr-3 text-[15px] outline-none sm:border-0 sm:bg-transparent"
              />
            </div>
            <button type="button" className="rounded-xl bg-[#216BFF] px-8 py-3 text-[15px] font-bold text-white hover:bg-[#1a5ae6]">
              Search
            </button>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["Shophouse", "Warehouse", "Floor plan"].map((p) => (
              <span
                key={p}
                className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[12px] font-semibold text-white backdrop-blur-sm"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="sale" className="border-b border-[#E8ECF2] bg-white py-4">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-2 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {KEYWORD_TABS.map((t, i) => (
            <button
              key={t}
              type="button"
              className={`whitespace-nowrap border-b-2 px-3 py-3 text-[13px] font-bold ${
                i === 0 ? "border-[#216BFF] text-[#216BFF]" : "border-transparent text-[#64748B]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      <section id="rent" className="sr-only" aria-hidden="true" />
      <Suspense
        fallback={
          <main className="min-h-[40vh] bg-[#F4F6F9] pt-8">
            <div className="mx-auto max-w-[1200px] px-4 text-center text-[14px] text-[#6B7280]">
              Loading commercial listings…
            </div>
          </main>
        }
      >
        <CommercialResultsClient />
      </Suspense>

      <main className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <section className="mt-20">
          <div className="flex items-center justify-between">
            <h2 className="text-[22px] font-bold text-[#0f294a]">Featured stories</h2>
            <Link href="/india/news" className="text-[14px] font-bold text-[#216BFF] hover:underline">
              See all
            </Link>
          </div>
          <div className="mt-8 space-y-6">
            {NEWS_ARTICLES.slice(0, 3).map((a) => (
              <div
                key={a.id}
                className="flex flex-col gap-4 border-b border-[#F1F5F9] pb-6 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-[17px] font-bold text-[#216BFF] hover:underline">{a.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[14px] text-[#64748B]">{a.excerpt}</p>
                  <p className="mt-2 text-[12px] text-[#94A3B8]">{a.date}</p>
                </div>
                <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-lg sm:h-24 sm:w-40">
                  <Image src={a.image} alt="" fill className="object-cover" sizes="160px" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-8 rounded-2xl bg-[#F8FAFC] p-8 lg:grid-cols-2">
          <div>
            <h2 className="text-[18px] font-bold text-[#0f294a]">Latest new launches (mixed-use)</h2>
            <ul className="mt-4 space-y-3">
              {["Prestige Tech Park II", "Godrej Infinity", "One Embassy Boulevard"].map((n) => (
                <li key={n} className="flex justify-between border-b border-[#E8ECF2] pb-2 text-[14px] font-semibold text-[#374151]">
                  {n}
                  <span className="text-[12px] font-normal text-[#94A3B8]">Gurugram · Mixed-use</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[18px] font-bold text-[#0f294a]">Search by area</h2>
            <div className="mt-4 grid grid-cols-2 gap-2 text-[13px] font-semibold text-[#216BFF]">
              {["Central", "East", "West", "North"].map((r) => (
                <Link key={r} href="/india/sale" className="rounded-lg bg-white px-3 py-2 ring-1 ring-[#E8ECF2] hover:underline">
                  {r} region
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 overflow-hidden rounded-2xl bg-gradient-to-r from-[#DBEAFE] to-[#E0E7FF] p-8 md:flex md:items-center md:gap-10 md:p-12">
          <div className="relative mx-auto h-44 w-32 shrink-0 rounded-2xl bg-white/80 shadow-lg md:mx-0" />
          <div>
            <h2 className="text-[22px] font-bold text-[#0f294a]">Do more on the Ziphomz app</h2>
            <p className="mt-2 text-[14px] text-[#475569]">Save commercial leads and share listings with your team.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex h-11 min-w-[140px] items-center justify-center rounded-lg bg-black text-[11px] font-semibold text-white">
                App Store
              </span>
              <span className="inline-flex h-11 min-w-[140px] items-center justify-center rounded-lg bg-black text-[11px] font-semibold text-white">
                Google Play
              </span>
            </div>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
