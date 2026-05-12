"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";

export default function FavouritesClient() {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!hydrated) return;
    if (!isAuthenticated) return;
    router.replace("/dashboard/saved");
  }, [hydrated, isAuthenticated, router]);

  const loginHref = buildLoginUrl({ next: "/dashboard/saved" });

  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[900px] px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">Favourites</span>
        </nav>

        <div className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-8 shadow-sm">
          <h1 className="text-[28px] font-bold text-[#0f172a]">Favourites</h1>
          <p className="mt-2 text-[15px] text-[#64748B]">
            Your saved listings will show here after you sign in.
          </p>
          {!hydrated ? (
            <p className="mt-3 text-[14px] font-medium text-[#64748B]">Processing...</p>
          ) : isAuthenticated ? (
            <p className="mt-3 text-[14px] font-medium text-[#64748B]">Redirecting...</p>
          ) : (
            <p className="mt-3 text-[14px] font-medium text-[#64748B]">
              <Link href={loginHref} className="font-bold text-[#1e5af0] hover:underline">
                Sign in
              </Link>{" "}
              to view your shortlist.
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/india/sale"
              className="rounded-xl bg-[#1e5af0] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#1a4fd4]"
            >
              Browse homes for sale
            </Link>
            <Link
              href="/india/rent"
              className="rounded-xl border border-[#E2E8F0] bg-white px-5 py-2.5 text-[14px] font-bold text-[#0f172a] hover:bg-[#F8FAFC]"
            >
              Browse rentals
            </Link>
          </div>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}

