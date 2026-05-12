import {
  HomeAppBanner,
  HomeBeginSearch,
  HomeExpert,
  HomeExploreZiphomz,
  HomeFeaturedProjects,
  HomeFooter,
  HomeHeader,
  HomeHero,
  HomeKeywords,
  HomeLaunches,
  HomeListingsExclusiveZiphomz,
  HomePopularListings,
  HomePopularProjects,
  HomePromoCards,
  HomeStories,
  HomeTravelNeighbourhood,
  HomeValueBanner,
  HomeVideoListings,
} from "@/features/home/components";
import HomeJsonLd from "./HomeJsonLd";

export const metadata = {
  title: "India homes for sale, rent & new launches",
  description:
    "Find flats, villas, plots, builder floors, and PG or room rentals across India. Search by city and locality, compare listings, and explore new launches on Ziphomz.",
  keywords: [
    "India property",
    "flats for sale",
    "property rent India",
    "new launch apartments",
    "Ziphomz",
    "real estate India",
  ],
  openGraph: {
    title: "Ziphomz — India property search",
    description:
      "Find homes for sale and rent in India — apartments, villas, plots, and new launches.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ziphomz — India property search",
    description:
      "Find homes for sale and rent in India — apartments, villas, plots, and new launches.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      <HomeHeader />
      <main
        id="main-content"
        className="min-h-screen bg-white text-[15px] font-normal leading-relaxed text-[#1a1a1a]"
      >
        <HomeHero />
        <HomePromoCards />
        <HomeKeywords />
        <HomePopularProjects />
        <HomeVideoListings />
        <HomePopularListings />
        <HomeStories />
        <HomeListingsExclusiveZiphomz />
        <HomeExploreZiphomz />
        <HomeBeginSearch />
        <HomeExpert />
        <HomeAppBanner />
      </main>
      <HomeFooter />
    </>
  );
}
