import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import ExploreLocalitiesClient from "../ExploreLocalitiesClient";

export const metadata = {
  title: "Cities & localities in India",
  description: "Browse Indian cities and localities — photos, guides, and listings on Ziphomz.",
};

export default function NeighbourhoodsPage() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <HomeHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#216BFF]">
            Home
          </Link>
          <span className="mx-2 text-[#D1D5DB]">›</span>
          <Link href="/india/explore" className="hover:text-[#216BFF]">
            Explore
          </Link>
          <span className="mx-2 text-[#D1D5DB]">›</span>
          <span className="text-[#475569]">Neighbourhoods</span>
        </nav>

        <h1 className="mt-6 text-center text-[32px] font-bold tracking-tight text-[#0f294a] md:text-[38px]">
          All neighbourhoods
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-[15px] text-[#64748B]">
          Browse localities with live approved listings (data comes from the backend).
        </p>

        <ExploreLocalitiesClient />
      </main>
      <HomeFooter />
    </div>
  );
}
