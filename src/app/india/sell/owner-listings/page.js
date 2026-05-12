import Image from "next/image";
import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import OwnerListingsBrowseClient from "./OwnerListingsBrowseClient";
import OwnerListingsSellerClient from "./OwnerListingsSellerClient";

export const metadata = {
  title: "Owner listings",
  description:
    "List your Indian property to rent or sell with Ziphomz — reach serious buyers and tenants.",
};

const PINK = "#ff4d89";

function IconClipboard({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden>
      <rect x="14" y="10" width="36" height="46" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="M22 10V6a4 4 0 014-4h12a4 4 0 014 4v4" stroke="currentColor" strokeWidth="2" />
      <path d="M22 28h20M22 36h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconPlane({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden>
      <path
        d="M8 36 L56 12 L32 40 L20 36 L8 36 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M20 36 L14 52 L24 44" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function IconMoney({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden>
      <path
        d="M18 48c-4 0-8-4-8-10V22c0-6 4-10 10-10h24c6 0 10 4 10 10v16c0 6-4 10-8 10"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="32" cy="30" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M32 26v8M29 30h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function OwnerListingsPage() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <HomeHeader />

      <section className="relative min-h-[360px] overflow-hidden md:min-h-[420px]">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
          alt=""
          fill
          className="object-cover object-[center_30%]"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/25" />
        <div className="relative z-10 mx-auto flex min-h-[360px] max-w-[1140px] flex-col justify-center px-4 py-20 sm:px-6 md:min-h-[420px] lg:px-8">
          <h1 className="max-w-xl text-[40px] font-bold leading-[1.1] tracking-tight text-white md:text-[48px]">
            Owner Listings
          </h1>
          <p className="mt-4 max-w-lg text-[18px] leading-relaxed text-white/95">
            List your property to rent or sell
          </p>
          <Link
            href="#start"
            className="mt-10 inline-flex w-fit rounded-lg px-10 py-3.5 text-[15px] font-bold text-white shadow-lg transition hover:brightness-105"
            style={{ backgroundColor: PINK }}
          >
            Start listing now
          </Link>
        </div>
      </section>

      <main className="mx-auto max-w-[1140px] px-4 py-20 sm:px-6 lg:px-8">
        <section className="grid gap-10 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-16">
          <h2
            className="border-l-4 pl-5 text-[24px] font-bold leading-tight text-[#0f294a]"
            style={{ borderColor: PINK }}
          >
            Ziphomz Owner Listings
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.7] text-[#6B7280]">
            <p>
              India’s property market moves quickly — and buyers compare dozens of listings before they shortlist.
              Ziphomz Owner Listings helps your home stand out with a clear story, quality visuals, and structured
              details that serious seekers expect.
            </p>
            <p>
              Whether you are testing the market or ready to transact, you stay in control: publish on your timeline,
              respond to enquiries in one place, and upgrade to full agent support whenever you need it.
            </p>
          </div>
        </section>

        <OwnerListingsBrowseClient />
        <OwnerListingsSellerClient />

        <section className="mt-24 grid gap-10 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-16">
          <h2
            className="h-fit border-l-4 pl-5 text-[22px] font-bold text-[#0f294a]"
            style={{ borderColor: PINK }}
          >
            What are owner listings?
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#6B7280]">
            Owner listings are homes listed directly by the seller or landlord on Ziphomz — displayed alongside
            agent-listed inventory so buyers can compare fairly. It is ideal when you want transparency, faster feedback,
            or a hybrid approach with an agent.
          </p>
        </section>

        <section className="mt-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F3F4F6] shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
              <Image
                src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=900&q=80"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2
                className="border-l-4 pl-5 text-[22px] font-bold text-[#0f294a]"
                style={{ borderColor: PINK }}
              >
                Why owner listings?
              </h2>
              <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#4B5563]">
                {[
                  "Reach active seekers browsing Ziphomz daily — residential and by estate",
                  "Guided listing flow: photos, floor plan slots, and key facts that reduce back-and-forth",
                  "Enquiry inbox so you never miss a lead while you are on the move",
                  "Optional handover to a verified agent for viewings and offer management",
                ].map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-0.5 shrink-0 text-[16px] font-bold" style={{ color: PINK }}>
                      ✓
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-28">
          <h2 className="text-center text-[24px] font-bold text-[#0f294a]">How does this service work?</h2>
          <div className="mx-auto mt-14 grid max-w-[960px] gap-12 sm:grid-cols-3 sm:gap-8">
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center text-[#64748B]">
                <IconClipboard className="h-16 w-16" />
              </div>
              <p className="mt-6 text-[16px] font-bold text-[#0f294a]">
                Create a listing <span className="font-normal text-[#6B7280]">with property details</span>
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center text-[#64748B]">
                <IconPlane className="h-16 w-16" />
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-[#4B5563]">
                Receive enquiries from buyers &amp; tenants — <span className="font-bold text-[#0f294a]">arrange viewings</span>{" "}
                on your schedule
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center text-[#64748B]">
                <IconMoney className="h-16 w-16" />
              </div>
              <p className="mt-6 text-[16px] font-bold text-[#0f294a]">Close deals</p>
              <p className="mt-2 text-[14px] text-[#6B7280]">With your lawyer or a Ziphomz partner agent</p>
            </div>
          </div>
        </section>

        <section className="mt-28 grid gap-10 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-16">
          <h2
            className="border-l-4 pl-5 text-[22px] font-bold text-[#0f294a]"
            style={{ borderColor: PINK }}
          >
            What do we provide you with?
          </h2>
          <ul className="space-y-4 text-[15px] leading-relaxed text-[#4B5563]">
            {[
              "Listing quality checklist — fewer rejections, faster approvals",
              "Performance snapshot: views, saves, and enquiry trends",
              "Fair exposure next to agent listings in search results",
              "Upgrade paths to premium placement and agent concierge",
            ].map((line) => (
              <li key={line} className="flex gap-3">
                <span className="font-bold" style={{ color: PINK }}>
                  ✓
                </span>
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-16">
            <h2
              className="border-l-4 pl-5 text-[22px] font-bold text-[#0f294a]"
              style={{ borderColor: PINK }}
            >
              Most common questions
            </h2>
            <div className="space-y-3">
              {[
                {
                  q: "Do I need an agent to list?",
                  a: "No — you can publish as an owner. Many sellers later engage an agent for viewings, photography, or offer negotiation.",
                },
                {
                  q: "Are there fees?",
                  a: "Core owner listing fees depend on the package you pick. Agent advertising packages are listed separately under Advertise With Ziphomz.",
                },
              ].map((faq, i) => (
                <details key={faq.q} className="group border-b border-[#E5E7EB] pb-4" open={i === 1}>
                  <summary className="flex cursor-pointer list-none gap-2 text-[15px] font-semibold text-[#0f294a] marker:content-none [&::-webkit-details-marker]:hidden">
                    <span style={{ color: PINK }}>+</span>
                    {faq.q}
                  </summary>
                  <p className="mt-3 pl-6 text-[14px] leading-relaxed text-[#6B7280]">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div
          id="start"
          className="mt-28 rounded-2xl bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#6366f1] px-6 py-14 text-center text-white shadow-xl sm:px-10"
        >
          <p className="text-[26px] font-bold">Start listing now</p>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-white/90">
            Tell us your address and unit details — we will walk you through photos, pricing, and go-live checks.
          </p>
          <button
            type="button"
            className="mt-8 rounded-md px-14 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-white shadow-md"
            style={{ backgroundColor: PINK }}
          >
            List now
          </button>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-8">
          <Link href="/india/sell" className="text-[15px] font-semibold text-[#0052FF] hover:underline">
            ← Sell hub
          </Link>
          <Link href="/find-agent" className="text-[15px] font-semibold text-[#0052FF] hover:underline">
            Find an agent
          </Link>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
