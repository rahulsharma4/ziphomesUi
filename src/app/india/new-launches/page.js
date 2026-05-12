import Image from "next/image";
import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import { NEWS_ARTICLES } from "@/features/marketing/data/marketingData";
import NewLaunchesClient from "./NewLaunchesClient";

export const metadata = {
  title: "New launch apartments & projects in India",
  description:
    "Discover new launch projects on Ziphomz — search by city, locality, and budget.",
};

export default function NewLaunchesPage() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <HomeHeader />

      <a id="possession-2026" className="block scroll-mt-24" aria-hidden="true" />
      <section className="relative min-h-[280px] overflow-hidden md:min-h-[320px]">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=85"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/55 to-transparent" />
        <div className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center px-4 py-16 text-center md:py-20">
          <h1 className="text-[32px] font-bold tracking-tight text-white md:text-[40px]">
            Find new launches in India
          </h1>
          <p className="mt-3 max-w-xl text-[15px] text-white/90">
            Search hundreds of new projects — filter by city, budget, and possession timeline on Ziphomz.
          </p>
          <div className="mt-8 w-full max-w-[640px] rounded-2xl bg-white p-2 shadow-xl">
            <div className="mb-2 flex justify-center gap-2 border-b border-[#F1F5F9] pb-2">
              {["City", "Project name", "Metro / corridor"].map((t) => (
                <button
                  key={t}
                  type="button"
                  className="rounded-lg px-3 py-1.5 text-[12px] font-semibold text-[#64748B] first:bg-[#EFF6FF] first:text-[#216BFF]"
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="search"
                placeholder="Search by project, district, or developer"
                className="min-h-[48px] flex-1 rounded-xl border-0 bg-[#F8FAFC] px-4 text-[15px] outline-none ring-[#216BFF] focus:ring-2"
              />
              <button
                type="button"
                className="shrink-0 rounded-xl bg-[#216BFF] px-6 text-[15px] font-bold text-white hover:bg-[#1a5ae6]"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      <a id="possession-2027" className="block scroll-mt-24" aria-hidden="true" />
      <a id="possession-2028" className="block scroll-mt-24" aria-hidden="true" />
      <a id="premium" className="block scroll-mt-24" aria-hidden="true" />
      <NewLaunchesClient />

      <main className="mx-auto max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">

        <section className="mt-20 rounded-2xl border border-[#E8ECF2] bg-[#F8FAFC] p-6 md:p-10">
          <h2 className="text-[22px] font-bold text-[#0f294a]">New launches on map</h2>
          <p className="mt-2 text-[14px] text-[#64748B]">Visualise projects by district — switch to list view anytime.</p>
          <div className="relative mt-6 aspect-[21/9] overflow-hidden rounded-xl bg-[#E2E8F0]">
            <Image
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80"
              alt=""
              fill
              className="object-cover opacity-90"
              sizes="(max-width:1200px) 100vw, 1200px"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#0f172a]/25">
              <button
                type="button"
                className="rounded-xl bg-white px-6 py-3 text-[14px] font-bold text-[#216BFF] shadow-lg"
              >
                Open interactive map
              </button>
            </div>
          </div>
        </section>

        <section className="mt-20 border-t border-[#E8ECF2] pt-16">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[22px] font-bold text-[#0f294a]">Latest new launch news</h2>
            <Link href="/india/news" className="text-[14px] font-bold text-[#216BFF] hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {NEWS_ARTICLES.slice(0, 3).map((a) => (
              <article key={a.id} className="overflow-hidden rounded-xl border border-[#E8ECF2] bg-white shadow-sm">
                <div className="relative aspect-[16/10]">
                  <Image src={a.image} alt="" fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#216BFF]">{a.category}</p>
                  <h3 className="mt-2 text-[15px] font-bold leading-snug text-[#0f294a]">{a.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[13px] text-[#64748B]">{a.excerpt}</p>
                  <p className="mt-3 text-[12px] text-[#94A3B8]">{a.date}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-[22px] font-bold text-[#0f294a]">Frequently asked questions</h2>
          <div className="mt-6 divide-y divide-[#E8ECF2] rounded-xl border border-[#E8ECF2] bg-white">
            {[
              {
                q: "What counts as a new launch on Ziphomz?",
                a: "Typically first-sales private projects and selected under-construction apartment towers — availability updates as developers release phases.",
              },
              {
                q: "How is progressive payment calculated?",
                a: "Staged payments follow standard sale timelines; use our calculators for indicative schedules before you commit.",
              },
              {
                q: "Can I compare new vs resale on the same search?",
                a: "Yes — switch listing type or open comparable resale units in the same locality from project pages.",
              },
            ].map((faq) => (
              <details key={faq.q} className="group px-4 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[15px] font-semibold text-[#0f294a] marker:content-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="text-[#216BFF] group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-[#64748B]">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-2xl bg-gradient-to-r from-[#EFF6FF] to-[#E0E7FF] px-6 py-12 text-center">
          <p className="text-[20px] font-bold text-[#0f294a]">Get the Ziphomz app</p>
          <p className="mt-2 text-[14px] text-[#475569]">Save projects, get alerts, and message agents on the go.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <span className="inline-flex h-11 min-w-[140px] items-center justify-center rounded-lg bg-black text-[12px] font-semibold text-white">
              App Store
            </span>
            <span className="inline-flex h-11 min-w-[140px] items-center justify-center rounded-lg bg-black text-[12px] font-semibold text-white">
              Google Play
            </span>
          </div>
        </section>

        <section className="mt-16 max-w-[820px]">
          <h2 className="text-[20px] font-bold text-[#0f294a]">A practical guide to new launches in India</h2>
          <div className="mt-4 space-y-4 text-[14px] leading-relaxed text-[#4B5563]">
            <p>
              New launch apartments remain a major path for owner-occupiers and investors who value fresh leases, developer warranties, and staged payments. On Ziphomz we aggregate project facts, indicative pricing, and proximity cues so you can shortlist before you visit a sales office.
            </p>
            <p>
              Whether you are comparing mid-range markets in Noida or premium sea-facing projects in Mumbai, pair listing data with our mortgage and stamp duty tools — then connect with a verified agent for unit-level advice.
            </p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
