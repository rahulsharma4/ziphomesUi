export async function generateMetadata({ params }) {
  const slug = params && params.slug != null ? String(params.slug) : "";
  const safeSlug = slug ? encodeURIComponent(slug) : "";
  const canonicalPath = safeSlug ? `/india/listing/${safeSlug}` : "/india/listing";

  return {
    title: "Listing details",
    description: "Listing details on Ziphomz.",
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      url: canonicalPath,
    },
  };
}

export default function ListingSlugLayout({ children }) {
  return children;
}
