import { Suspense } from "react";
import { notFound } from "next/navigation";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import ListingResultsView from "@/features/listings/components/ListingResultsView";
import ListingBrowseJsonLd from "@/features/listings/components/ListingBrowseJsonLd";
import {
  getSaleCategoryMeta,
  isValidSaleCategory,
  SALE_CATEGORY_SLUGS,
} from "@/features/listings/config/listingCategoryMeta";

export function generateStaticParams() {
  return SALE_CATEGORY_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  if (!isValidSaleCategory(category)) {
    return { title: "Not found" };
  }
  const meta = getSaleCategoryMeta(category);
  const canonicalPath = `/india/sale/${category}`;
  return {
    title: meta.pageTitle,
    description: meta.description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: meta.pageTitle,
      description: meta.description,
      url: canonicalPath,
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

export default async function IndiaSaleCategoryPage({ params }) {
  const { category } = await params;
  if (!isValidSaleCategory(category)) {
    notFound();
  }

  const meta = getSaleCategoryMeta(category);
  const canonicalPath = `/india/sale/${category}`;
  const jsonName = `${meta.segmentLabel} for sale in India`;

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a]">
      <ListingBrowseJsonLd path={canonicalPath} name={jsonName} description={meta.description} />
      <HomeHeader />
      <Suspense fallback={<ListingsFallback />}>
        <ListingResultsView mode="sale" categorySlug={category} />
      </Suspense>
      <HomeFooter />
    </div>
  );
}
