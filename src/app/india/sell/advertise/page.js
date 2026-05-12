import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import { mockAgents } from "@/features/sell/data/mockAgents";

export const metadata = {
  title: "Advertise with Ziphomz",
  description:
    "Marketing packages and tools for property agents — listings, visibility, and support on Ziphomz.",
};

const HERO_NAVY = "#002D62";
const BRAND_BTN = "#0B84FF";

const plans = [
  {
    name: "STANDARD",
    period: "QUARTERLY",
    price: "$199",
    accent: "#216BFF",
    features: [
      "Up to 25 live listings",
      "Profile + team roster page",
      "Standard search placement",
      "Monthly performance email",
      "Email support (2 business days)",
    ],
    cta: "Start with Standard",
  },
  {
    name: "PREMIUM",
    period: "QUARTERLY",
    price: "$399",
    accent: "#E91E8C",
    features: [
      "Everything in Standard",
      "Featured slots in agent directory",
      "Lead routing & WhatsApp handoff",
      "Auto-repost for stale listings",
      "Priority chat support",
    ],
    cta: "Go Premium",
    highlight: true,
  },
  {
    name: "ENTERPRISE",
    period: "CUSTOM",
    price: "Let’s talk",
    accent: "#F97316",
    features: [
      "Multi-seat agency workspace",
      "Bulk listing feed / API",
      "Dedicated account director",
      "Co-branded campaigns",
      "SLA-backed technical support",
    ],
    cta: "Contact sales",
  },
];

const tableSections = [
  {
    label: "Marketing",
    rows: [
      { feature: "Featured directory badge", s: false, p: true, e: true },
      { feature: "Sponsored project slots", s: false, p: true, e: true },
      { feature: "Retargeting creatives", s: false, p: false, e: true },
    ],
  },
  {
    label: "Listings",
    rows: [
      { feature: "Active listing cap", s: "25", p: "80", e: "Unlimited" },
      { feature: "Auto-repost refresh", s: false, p: true, e: true },
      { feature: "Bulk upload / feed", s: false, p: "Add-on", e: true },
    ],
  },
  {
    label: "Support",
    rows: [
      { feature: "Onboarding session", s: false, p: true, e: true },
      { feature: "Response SLA", s: "48h", p: "24h", e: "4h" },
      { feature: "Dedicated manager", s: false, p: false, e: true },
    ],
  },
];

function Cell({ value }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="text-[#16A34A]" aria-label="Included">
        ✓
      </span>
    ) : (
      <span className="text-[#D1D5DB]">·</span>
    );
  }
  return <span className="text-[#4B5563]">{value}</span>;
}

export default function AdvertisePage() {
  const topAgents = mockAgents.slice(0, 6);

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <HomeHeader />

      <section className="relative overflow-hidden" style={{ backgroundColor: HERO_NAVY }}>
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:py-20">
          <div className="text-white">
            <h1 className="text-[34px] font-bold leading-[1.12] tracking-tight md:text-[42px] lg:text-[44px]">
              Maximize your listing brand on Ziphomz
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/88">
              Present your team to the most relevant and active property seekers in India — with placements,
              insights, and tools built for production-scale agents.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#plans"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg px-8 text-[15px] font-semibold text-white transition hover:brightness-110"
                style={{ backgroundColor: BRAND_BTN }}
              >
                Publish Now
              </a>
              <a
                href="mailto:support@ziphomz.com?subject=Ziphomz%20agent%20advertising"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/55 px-8 text-[15px] font-semibold text-white transition hover:bg-white/10"
              >
                Contact Us
              </a>
            </div>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] lg:max-w-none">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent" />
            <Image
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=85"
              alt=""
              fill
              className="rounded-2xl object-cover object-[center_15%] shadow-2xl"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
            />
            <div className="absolute -right-2 top-8 rounded-xl border border-white/20 bg-white/95 px-3 py-2 text-[11px] font-semibold text-[#002D62] shadow-lg">
              +12 new leads
            </div>
            <div className="absolute bottom-10 left-0 rounded-xl border border-white/20 bg-white/95 px-3 py-2 text-[11px] font-semibold text-[#002D62] shadow-lg">
              Listing boosted
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5E7EB] bg-[#FAFAFA] py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[24px] font-bold text-[#0f294a]">Meet some of our top agents</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-[15px] text-[#6B7280]">
            A snapshot of professionals already growing with Ziphomz — replace with your live leaderboard when connected.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topAgents.map((a) => (
              <div
                key={a.id}
                className="flex flex-col items-center rounded-xl border border-[#E5E7EB] bg-white px-5 py-6 text-center shadow-sm"
              >
                <div className="relative h-[72px] w-[72px] overflow-hidden rounded-full border border-[#E5E7EB] bg-[#F3F4F6]">
                  <Image src={a.image} alt="" fill className="object-cover" sizes="72px" />
                </div>
                <p className="mt-4 text-[16px] font-bold text-[#0f294a]">{a.name}</p>
                <div className="mt-4 flex w-full gap-2">
                  <button
                    type="button"
                    className="flex-1 rounded-lg py-2 text-[13px] font-semibold text-white"
                    style={{ backgroundColor: BRAND_BTN }}
                  >
                    Chat
                  </button>
                  <button
                    type="button"
                    className="flex-1 rounded-lg border border-[#D1D5DB] bg-white py-2 text-[13px] font-semibold text-[#15803D]"
                  >
                    Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8">
        <h2 id="plans" className="text-center text-[28px] font-bold text-[#0f294a]">
          Pick the plan that fits your goals
        </h2>
        <p className="mx-auto mt-3 max-w-[640px] text-center text-[15px] leading-relaxed text-[#6B7280]">
          Choose the right visibility and automation tier — upgrade anytime as your listing volume grows.
        </p>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_4px_24px_rgba(15,23,42,0.06)] ${
                p.highlight ? "ring-2 ring-[#E91E8C]/25" : ""
              }`}
            >
              <div className="h-1.5 w-full" style={{ backgroundColor: p.accent }} />
              <div className="flex flex-1 flex-col p-7">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">{p.period}</p>
                <h3 className="mt-2 text-[20px] font-bold text-[#0f294a]">{p.name}</h3>
                <p className="mt-4 text-[32px] font-bold leading-none text-[#0f294a]">{p.price}</p>
                <ul className="mt-8 flex-1 space-y-3 text-[14px] text-[#4B5563]">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-[#16A34A]">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`mt-10 w-full rounded-xl py-3.5 text-[15px] font-bold text-white ${
                    p.highlight ? "" : ""
                  }`}
                  style={{ backgroundColor: p.highlight ? "#E91E8C" : BRAND_BTN }}
                >
                  {p.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-24">
          <h3 className="text-[22px] font-bold text-[#0f294a]">Full feature comparison</h3>
          <div className="mt-8 overflow-x-auto rounded-xl border border-[#E5E7EB] shadow-sm">
            <table className="w-full min-w-[720px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                  <th className="px-4 py-4 font-semibold text-[#0f294a]">Feature</th>
                  <th className="px-4 py-4 font-semibold text-[#0f294a]">Standard</th>
                  <th className="px-4 py-4 font-semibold text-[#0f294a]">Premium</th>
                  <th className="px-4 py-4 font-semibold text-[#0f294a]">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {tableSections.map((sec) => (
                  <Fragment key={sec.label}>
                    <tr className="bg-[#EFF6FF]/80">
                      <td colSpan={4} className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1e40af]">
                        {sec.label}
                      </td>
                    </tr>
                    {sec.rows.map((row) => (
                      <tr key={`${sec.label}-${row.feature}`} className="border-b border-[#F3F4F6]">
                        <td className="px-4 py-3.5 font-medium text-[#374151]">{row.feature}</td>
                        <td className="px-4 py-3.5">
                          <Cell value={row.s} />
                        </td>
                        <td className="px-4 py-3.5">
                          <Cell value={row.p} />
                        </td>
                        <td className="px-4 py-3.5">
                          <Cell value={row.e} />
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-16 flex flex-wrap justify-center gap-8">
          <Link href="/india/sell" className="text-[15px] font-semibold text-[#0052FF] hover:underline">
            ← Sell hub
          </Link>
          <Link href="/find-agent" className="text-[15px] font-semibold text-[#0052FF] hover:underline">
            Agent directory
          </Link>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
