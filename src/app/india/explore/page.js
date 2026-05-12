import Image from "next/image";
import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import ExploreNavGrid from "@/features/marketing/components/ExploreNavGrid";
import { EXPLORE_LINKS } from "@/features/marketing/data/marketingData";
import ExplorePopularLocalitiesClient from "./ExplorePopularLocalitiesClient";

export const metadata = {
  title: "Explore India — cities, localities & property types",
  description:
    "Explore apartments, houses, plots, and popular localities across India on Ziphomz.",
};

export default function ExploreHubPage() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <HomeHeader />
      <section className="relative border-b border-[#E8ECF2] bg-[#F8FAFC] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#216BFF]">Explore</p>
          <h1 className="mt-2 text-[34px] font-bold tracking-tight text-[#0f294a] md:text-[40px]">
            Discover India by home type &amp; place
          </h1>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#64748B]">
            From metro-linked apartments to independent villas and investment plots — start with a guide that fits your
            journey.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <ExploreNavGrid items={EXPLORE_LINKS} />

        <section className="mt-20">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[22px] font-bold text-[#0f294a]">Popular localities</h2>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[14px] font-bold">
              <Link href="/india/explore/cities" className="text-[#216BFF] hover:underline">
                Cities (live data) →
              </Link>
              <Link href="/india/explore/neighbourhoods" className="text-[#64748B] hover:text-[#216BFF] hover:underline">
                Neighbourhoods →
              </Link>
            </div>
          </div>
          <ExplorePopularLocalitiesClient />
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
