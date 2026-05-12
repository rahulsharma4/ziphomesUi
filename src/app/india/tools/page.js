import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import { CALCULATOR_TOOLS } from "@/features/calculators/data/calculatorNav";

export const metadata = {
  title: "Property calculators",
  description:
    "Eligibility, stamp duty, TDSR, EMI-to-income, affordability, mortgage, and progressive payment calculators on Ziphomz.",
};

export default function ToolsHubPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">Calculators</span>
        </nav>
        <h1 className="mt-6 text-[32px] font-bold text-[#0f172a]">Property calculators</h1>
        <p className="mt-2 max-w-[640px] text-[15px] text-[#64748B]">
          Plan your next move with Ziphomz — from stamp duty to loan limits. These tools are indicative; always confirm with your state
          registration office, RERA where applicable, and your bank.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CALCULATOR_TOOLS.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/india/tools/${t.slug}`}
                className="flex h-full flex-col rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm transition hover:border-[#BFDBFE] hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-[17px] font-bold text-[#14205A]">{t.title}</h2>
                  {t.badge ? (
                    <span className="shrink-0 rounded bg-[#F472B6] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                      {t.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 flex-1 text-[14px] leading-snug text-[#64748B]">{t.short}</p>
                <span className="mt-4 text-[14px] font-bold text-[#1e5af0]">Open calculator →</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <HomeFooter />
    </div>
  );
}
