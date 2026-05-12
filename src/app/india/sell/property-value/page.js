import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import PropertyValueClient from "./PropertyValueClient";

export const metadata = {
  title: "Property value tool",
  description:
    "Estimate your flat, apartment, or independent house value with Ziphomz — track trends and market insights.",
};

const BRAND = "#0052FF";
const NAVY = "#0B2A4A";

function IconBuilding({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 21V8l6-4 6 4v13M4 21h16M9 21v-4h2v4M13 21v-4h2v4M9 12h2M9 15h2M13 12h2M13 15h2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconSearch({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
      <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function FeatureCard({ title, body }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFF6FF]">
        <IconBuilding className="h-6 w-6 text-[#64748B]" />
      </div>
      <h3 className="text-[17px] font-bold leading-snug" style={{ color: NAVY }}>
        {title}
      </h3>
      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#6B7280]">{body}</p>
      <button
        type="button"
        className="mt-5 w-fit text-[14px] font-semibold hover:underline"
        style={{ color: BRAND }}
      >
        Check now
      </button>
    </div>
  );
}

function ReportChartMock() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative aspect-[21/9] min-h-[200px]">
        <svg viewBox="0 0 800 240" className="h-full w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="pvGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,180 C120,200 200,40 320,100 S520,20 640,80 S720,120 800,60 L800,240 L0,240 Z"
            fill="url(#pvGrad)"
          />
          <path
            d="M0,180 C120,200 200,40 320,100 S520,20 640,80 S720,120 800,60"
            fill="none"
            stroke="#db2777"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute left-[38%] top-[18%] rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-[11px] font-semibold shadow-md" style={{ color: NAVY }}>
          Mar 2019, ₹ 75,00,000
          <div className="text-[10px] font-normal text-[#6B7280]">21 sqm / unit mix</div>
        </div>
      </div>
    </div>
  );
}

function NeighboursIllustration() {
  return (
    <div className="relative flex aspect-[5/4] items-center justify-center">
      <div className="absolute bottom-6 left-8 h-24 w-28 rounded-lg bg-[#F9A8D4] shadow-inner" />
      <div className="absolute bottom-10 left-12 h-16 w-20 rounded-md bg-[#F472B6]/90" />
      <div className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full border-[10px] border-[#0052FF]/90 bg-white/30 shadow-xl backdrop-blur-[2px]">
        <svg viewBox="0 0 48 48" className="h-16 w-16 text-[#0052FF]" aria-hidden>
          <circle cx="22" cy="22" r="12" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M32 32 L44 44" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      <span className="absolute right-[18%] top-[22%] text-2xl opacity-80" aria-hidden>
        ✨
      </span>
      <span className="absolute bottom-[28%] right-[12%] text-xl opacity-70" aria-hidden>
        ✨
      </span>
    </div>
  );
}

export default function PropertyValuePage() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <HomeHeader />

      {/* Hero — map + price bubbles */}
      <section className="relative overflow-hidden bg-[#EEF2F7] px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #94a3b8 1px, transparent 0)`,
            backgroundSize: "36px 36px",
          }}
        />
        <svg
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(120%,520px)] w-[90%] max-w-[720px] -translate-x-1/2 -translate-y-[40%] opacity-[0.07]"
          viewBox="0 0 400 300"
          aria-hidden
        >
          <path
            fill="currentColor"
            className="text-[#64748B]"
            d="M80 40 L320 60 L340 200 L120 260 L40 180 Z"
          />
        </svg>

        <div className="pointer-events-none absolute left-[8%] top-[18%] hidden rounded-lg bg-white px-3 py-2 text-[12px] font-bold shadow-[0_4px_14px_rgba(0,0,0,0.12)] sm:block" style={{ color: NAVY }}>
          ₹ 1,12,00,000
        </div>
        <div className="pointer-events-none absolute right-[12%] top-[26%] hidden rounded-lg bg-white px-3 py-2 text-[12px] font-bold shadow-[0_4px_14px_rgba(0,0,0,0.12)] md:block" style={{ color: NAVY }}>
          ₹ 2,50,00,000
        </div>
        <div className="pointer-events-none absolute bottom-[32%] left-[20%] hidden rounded-lg bg-white px-3 py-2 text-[11px] font-semibold text-[#059669] shadow-[0_4px_14px_rgba(0,0,0,0.12)] lg:block">
          ↑ 4.2% vs last year
        </div>

        <div className="relative mx-auto max-w-[720px] text-center">
          <h1 className="text-[32px] font-bold tracking-tight md:text-[40px]" style={{ color: NAVY }}>
            Property Value Tool
          </h1>
          <p className="mt-3 text-[14px] text-[#6B7280]">Powered by Ziphomz Smart Algorithm</p>
          <p className="mt-2 text-[18px] font-semibold md:text-[20px]" style={{ color: NAVY }}>
            How much is my home worth?
          </p>

          <PropertyValueClient />
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            title="Resale flat value"
            body="Get an indicative value range for your flat type and locality — based on recent resale activity."
          />
          <FeatureCard
            title="Resale apartment value"
            body="See how your unit and project compare to similar homes transacted nearby."
          />
          <FeatureCard
            title="New launch (under construction) value"
            body="Plan ahead with a ballpark figure before handover or when considering an upgrade path."
          />
        </div>

        <section className="mt-24 text-center">
          <h2 className="text-[26px] font-bold md:text-[28px]" style={{ color: NAVY }}>
            What is Ziphomz Property Value Tool?
          </h2>
          <p className="mx-auto mt-4 max-w-[720px] text-[15px] leading-relaxed text-[#6B7280]">
            A fast way to understand what the market is signalling for your home — combining transaction patterns,
            listing dynamics, and comparable projects. It is not a formal valuation for financing or legal use.
          </p>
          <ul className="mx-auto mt-12 grid max-w-[900px] gap-x-10 gap-y-10 sm:grid-cols-2">
            {[
              {
                t: "Home value",
                d: "Indicative range anchored to recent comparable sales where data exists.",
              },
              {
                t: "Stay up to date",
                d: "Re-check before you list, after renovations, or when policy shifts.",
              },
              {
                t: "Personalized analysis",
                d: "Add unit attributes to sharpen the story for your block or stack.",
              },
              {
                t: "Property insights",
                d: "Spot momentum — volume, asking gaps, and neighbourhood context.",
              },
            ].map((x) => (
              <li key={x.t} className="flex gap-4 text-left">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF]">
                  <IconBuilding className="h-5 w-5 text-[#64748B]" />
                </div>
                <div>
                  <p className="text-[16px] font-bold" style={{ color: NAVY }}>
                    {x.t}
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#6B7280]">{x.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-28">
          <h2 className="text-center text-[26px] font-bold md:text-[28px]" style={{ color: NAVY }}>
            What does my Ziphomz Property Value Report show?
          </h2>
          <div className="mx-auto mt-10 max-w-[960px]">
            <ReportChartMock />
          </div>
          <ul className="mx-auto mt-10 grid max-w-[900px] gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {["Capital gain", "Recent transactions", "Rental value", "Price trends"].map((label) => (
              <li key={label} className="flex items-start gap-2 text-[14px] text-[#4B5563]">
                <span className="mt-0.5 font-bold" style={{ color: BRAND }}>
                  ✓
                </span>
                {label}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-28 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[26px] font-bold md:text-[28px]" style={{ color: NAVY }}>
              How much are my neighbours selling for?
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#6B7280]">
              See how similar homes in your block or project are priced — so you can set expectations before you commit to
              a listing strategy. Pair this view with a Ziphomz agent for viewings and negotiation.
            </p>
          </div>
          <NeighboursIllustration />
        </section>

        <section className="mt-28 border-t border-[#E5E7EB] pt-20 text-center">
          <h2 className="text-[26px] font-bold md:text-[28px]" style={{ color: NAVY }}>
            Start tracking your property value
          </h2>
          <div className="mx-auto mt-8 flex max-w-[640px] flex-col gap-3 sm:flex-row">
            <input
              type="search"
              placeholder="Find your home, e.g. Sector 15, Rohini"
              className="min-h-[52px] flex-1 rounded-xl border border-[#E5E7EB] px-4 text-[15px] outline-none ring-[#0052FF]/25 focus:ring-2"
            />
            <button
              type="button"
              className="min-h-[52px] rounded-xl px-8 text-[15px] font-semibold text-white"
              style={{ backgroundColor: BRAND }}
            >
              Calculate Now
            </button>
          </div>

          <p className="mt-14 text-[15px] font-semibold text-[#111827]">Get our mobile app</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <div className="flex h-11 min-w-[140px] items-center justify-center rounded-lg bg-black px-4 text-[12px] font-semibold text-white">
              App Store
            </div>
            <div className="flex h-11 min-w-[140px] items-center justify-center rounded-lg bg-black px-4 text-[12px] font-semibold text-white">
              Google Play
            </div>
          </div>
        </section>

        <section className="mt-24 border-t border-[#E5E7EB] pt-16">
          <h2 className="text-center text-[22px] font-bold" style={{ color: NAVY }}>
            Frequently Asked Questions
          </h2>
          <div className="mx-auto mt-8 max-w-[800px] divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {[
              {
                q: "How do I find the value of my home?",
                a: "Enter your address or project name in the search bar. We match it to available transaction and listing data to produce an indicative range.",
              },
              {
                q: "How accurate is Ziphomz Property Value Tool?",
                a: "Accuracy depends on data coverage for your unit type and recency of deals. Use it as a guide; a licensed appraiser or your bank may require a formal valuation.",
              },
              {
                q: "How many properties can I track with Ziphomz Property Value Tool?",
                a: "You can re-run searches for multiple addresses. Saved watchlists may be added as your account features roll out.",
              },
            ].map((faq) => (
              <details key={faq.q} className="group px-0 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[15px] font-semibold marker:content-none [&::-webkit-details-marker]:hidden" style={{ color: NAVY }}>
                  {faq.q}
                  <span className="text-[22px] font-light leading-none group-open:rotate-45" style={{ color: BRAND }}>
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-[#6B7280]">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-16 flex flex-wrap justify-center gap-6">
          <Link href="/india/sell" className="text-[15px] font-semibold hover:underline" style={{ color: BRAND }}>
            Sell hub
          </Link>
          <Link href="/find-agent" className="text-[15px] font-semibold hover:underline" style={{ color: BRAND }}>
            Find an agent
          </Link>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
