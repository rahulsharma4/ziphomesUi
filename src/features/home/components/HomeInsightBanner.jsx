import Link from "next/link";

export default function HomeInsightBanner() {
  return (
    <div className="border-b border-[#E8ECF2] bg-gradient-to-r from-[#F0F6FF] via-[#F7F9FC] to-[#F0F6FF]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-5 sm:px-5 md:flex-row md:items-center md:py-4 lg:px-0">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#216BFF]">
            APR 2026 REPORT
          </p>
          <p className="mt-1 text-[15px] font-semibold text-[#1a1a1a]">
            How much did your property appreciate?
          </p>
        </div>
        <Link
          href="/india/sell/property-value"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-semibold text-[#216BFF] shadow-sm ring-1 ring-[#216BFF]/20 transition hover:bg-[#216BFF] hover:text-white hover:ring-[#216BFF]"
        >
          Track it with X-Value
          <span aria-hidden>→</span>
        </Link>
        <p className="text-[12px] text-[#6B7280] md:ml-auto">
          Powered by{" "}
          <span className="font-semibold text-[#1a1a1a]">X-Value™</span>
        </p>
      </div>
    </div>
  );
}
