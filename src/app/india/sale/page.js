import { Suspense } from "react";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import ListingBrowseJsonLd from "@/features/listings/components/ListingBrowseJsonLd";
import SaleResultsView from "@/features/listings/components/SaleResultsView";

const PAGE_TITLE = "Residential properties for sale in India | Ziphomz";
const PAGE_DESC =
  "Browse flats, apartments, villas, plots, and builder floors for sale on Ziphomz.";
const CANONICAL_PATH = "/india/sale";

export async function generateMetadata() {
  return {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    alternates: { canonical: CANONICAL_PATH },
    openGraph: {
      title: PAGE_TITLE,
      description: PAGE_DESC,
      url: CANONICAL_PATH,
    },
  };
}

function ListingsFallback() {
  return (
    <main className="min-h-[50vh] bg-[#F4F6F9] pt-8">
      <div className="mx-auto max-w-[1200px] px-4 text-center text-[14px] text-[#6B7280]">
        Loading listings…
      </div>
    </main>
  );
}

export default function IndiaSalePage() {
  return (
    <div className="min-h-screen bg-white text-[#1a1a1a]">
      <ListingBrowseJsonLd
        path={CANONICAL_PATH}
        name="Residential properties for sale in India"
        description={PAGE_DESC}
      />
      <HomeHeader />
      <Suspense fallback={<ListingsFallback />}>
        <SaleResultsView />
      </Suspense>
      <HomeFooter />
    </div>
  );
}
