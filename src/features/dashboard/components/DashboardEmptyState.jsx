import Link from "next/link";
import { propertyCtaPrimary, propertyCtaSecondary } from "@/features/ui/propertyCtaStyles";

export default function DashboardEmptyState({ variant = "saved" }) {
  const isSaved = variant === "saved";

  return (
    <div className="rounded-2xl border border-[#E8ECF2] bg-gradient-to-b from-white to-[#F8FAFC] px-6 py-14 text-center shadow-[0_12px_40px_rgba(15,23,42,0.08)] ring-1 ring-black/[0.04] sm:px-12 sm:py-16">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#216BFF] shadow-inner ring-1 ring-[#216BFF]/10">
        {isSaved ? (
          <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      <h2 className="mt-8 text-[22px] font-bold tracking-tight text-[#111827] sm:text-[24px]">
        {isSaved ? "No saved properties yet" : "No inquiries yet"}
      </h2>
      <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#64748B]">
        {isSaved
          ? "Save listings you like from search results — they will appear here for quick access when you are signed in."
          : "When you contact owners or agents from a listing, your requests will show up here with status updates."}
      </p>
      <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
        <Link href="/india/sale" className={`${propertyCtaPrimary} sm:max-w-[240px] sm:flex-none`}>
          Browse properties for sale
        </Link>
        <Link href="/dashboard/add-property" className={`${propertyCtaSecondary} sm:max-w-[240px] sm:flex-none`}>
          Post a property
        </Link>
      </div>
    </div>
  );
}
