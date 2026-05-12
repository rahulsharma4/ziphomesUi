"use client";

import Link from "next/link";
import { useAuthModal } from "@/features/auth/AuthModalContext";

export default function HomeValueBanner() {
  const { openAuth } = useAuthModal();
  return (
    <section className="border-y border-[#D6E8FF] bg-gradient-to-br from-[#EEF5FF] via-white to-[#E8F2FF] py-10 md:py-14">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 sm:px-5 lg:grid-cols-[1fr_280px] lg:px-0">
        <div>
          <h2 className="text-[22px] font-bold text-[#1a1a1a] md:text-[26px]">
            Find your property value instantly
          </h2>
          <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-[#4B5563]">
            With Ziphomz&apos;s Property Value calculator, get the latest estimate
            of your home value and track your property to get notified on
            updates.
          </p>
          <div className="mt-6 rounded-2xl bg-white/90 p-2 shadow-sm ring-1 ring-[#C7D9F5]/60 sm:inline-flex sm:max-w-full sm:flex-row sm:items-stretch sm:p-1.5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
              <input
                type="text"
                placeholder="Enter address or postal code"
                className="min-h-[48px] w-full rounded-xl border-0 bg-[#F8FAFC] px-4 text-[15px] text-[#1a1a1a] outline-none ring-0 placeholder:text-[#9CA3AF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/25 sm:min-w-[240px] md:min-w-[320px]"
              />
              <button
                type="button"
                className="min-h-[48px] w-full shrink-0 rounded-xl bg-[#216BFF] px-5 text-[14px] font-semibold text-white shadow-md shadow-[#216BFF]/20 transition hover:bg-[#1a5ae6] sm:w-auto sm:px-8 sm:text-[15px]"
              >
                Calculate property value
              </button>
            </div>
          </div>
          <p className="mt-4 text-[14px] text-[#6B7280]">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => openAuth("login")}
              className="font-semibold text-[#216BFF] hover:underline"
            >
              Sign in
            </button>
          </p>
          <Link
            href="/india/sell/property-value"
            className="mt-2 inline-block text-[14px] font-semibold text-[#216BFF] hover:underline"
          >
            Learn more about property value
          </Link>
        </div>
        <div
          className="relative mx-auto aspect-[4/3] w-full max-w-[280px] overflow-hidden rounded-2xl border border-[#C7D9F5]/80 bg-white shadow-lg shadow-[#216BFF]/10 ring-1 ring-white"
          aria-hidden
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#216BFF]/20 to-sky-100" />
          <svg
            className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] text-[#216BFF]/35"
            viewBox="0 0 200 160"
            fill="none"
          >
            <path
              d="M20 120 L60 80 L100 100 L140 60 L180 90"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="60" cy="80" r="6" fill="#216BFF" opacity="0.6" />
            <circle cx="140" cy="60" r="6" fill="#216BFF" opacity="0.6" />
            <rect
              x="24"
              y="28"
              width="152"
              height="100"
              rx="8"
              stroke="currentColor"
              strokeWidth="2"
              fill="white"
              fillOpacity="0.5"
            />
          </svg>
          <p className="absolute bottom-3 left-0 right-0 text-center text-[12px] font-medium text-[#216BFF]">
            Map preview
          </p>
        </div>
      </div>
    </section>
  );
}
