import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";

export const metadata = {
  title: "Sell your property in India",
  description:
    "Value your home, list as an owner, find agents, or advertise with Ziphomz — all your selling tools in one place.",
};

const cards = [
  {
    href: "/india/sell/property-value",
    title: "Property value tool",
    sub: "Estimate flat, apartment, or villa value and track trends.",
    tag: "Owners",
  },
  {
    href: "/india/sell/owner-listings",
    title: "List Property As Owner",
    sub: "List your property to rent or sell on Ziphomz.",
    tag: "Owners",
  },
  {
    href: "/find-agent",
    title: "Property agent directory",
    sub: "Find trusted agents by specialization and area.",
    tag: "Owners",
  },
  {
    href: "/india/sell/advertise",
    title: "Advertise with Ziphomz",
    sub: "Packages and tools for property professionals.",
    tag: "Agents",
  },
];

export default function IndiaSellPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1a1a1a]">
      <HomeHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <p className="text-[13px] font-semibold uppercase tracking-wide text-[#216BFF]">Sell</p>
        <h1 className="mt-2 text-[30px] font-bold tracking-tight text-[#14205A] md:text-[36px]">
          Sell &amp; grow with Ziphomz
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#64748B]">
          Whether you are a homeowner planning your next move or an agent scaling your business — start from the path that
          matches you.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {cards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm transition hover:border-[#216BFF]/30 hover:shadow-md"
            >
              <span className="inline-block rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#216BFF]">
                {c.tag}
              </span>
              <h2 className="mt-3 text-[18px] font-bold text-[#14205A] group-hover:text-[#216BFF]">{c.title}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">{c.sub}</p>
              <span className="mt-4 inline-flex text-[14px] font-semibold text-[#216BFF]">
                Open →
              </span>
            </Link>
          ))}
        </div>

        <Link href="/" className="mt-12 inline-flex text-[15px] font-semibold text-[#64748B] hover:text-[#216BFF]">
          ← Back to home
        </Link>
      </main>
      <HomeFooter />
    </div>
  );
}
