import {
  LISTINGS_EXCLUSIVE_ZIPHOMZ,
  POPULAR_LISTINGS,
  VIDEO_LISTINGS,
} from "@/features/home/data/homeData";
import HomeListingCard from "./HomeListingCard";
import HomeSectionTitle from "./HomeSectionTitle";

export function HomeVideoListings() {
  return (
    <section className="border-t border-[#EEF1F5] bg-white py-7 md:py-8">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <HomeSectionTitle
          title="Listings with videos"
          actionLabel="See all"
          href="/india/sale"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEO_LISTINGS.map((item) => (
            <HomeListingCard
              key={item.name}
              item={item}
              showVideo
              showPrice
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePopularListings() {
  return (
    <section className="bg-white py-7 md:py-8">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <HomeSectionTitle
          title="Popular listings"
          actionLabel="See all"
          href="/india/sale"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_LISTINGS.map((item) => (
            <HomeListingCard key={item.name} item={item} showPrice />
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeListingsExclusiveZiphomz() {
  return (
    <section className="border-t border-[#EEF1F5] bg-white py-7 md:py-8">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <HomeSectionTitle
          title="Listings you’ll only find on Ziphomz"
          actionLabel="See all"
          href="/india/sale"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LISTINGS_EXCLUSIVE_ZIPHOMZ.map((item) => (
            <HomeListingCard key={item.name} item={item} showPrice />
          ))}
        </div>
      </div>
    </section>
  );
}
