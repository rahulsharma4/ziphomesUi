import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import FindAgentSection from "@/features/sell/components/FindAgentSection";

export const metadata = {
  title: "Property agent directory",
  description:
    "Search trusted property agents in India by name, agency, or specialization — Ziphomz.",
};

export default function FindAgentPage() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827]">
      <HomeHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <nav className="text-[13px] text-[#6B7280]" aria-label="Breadcrumb">
          <Link href="/" className="transition hover:text-[#0052FF]">
            Home
          </Link>
          <span className="mx-2 text-[#D1D5DB]">{">"}</span>
          <span className="text-[#4B5563]">Find Agent</span>
        </nav>

        <h1 className="mt-5 text-[32px] font-bold tracking-tight text-[#0f294a] md:text-[36px]">
          Property Agent Directory
        </h1>
        <p className="mt-3 max-w-[720px] text-[16px] leading-relaxed text-[#6B7280]">
          Search trusted property agents in India by name, agency, specialization, or RERA ID.
        </p>

        <div className="mt-10">
          <FindAgentSection />
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
