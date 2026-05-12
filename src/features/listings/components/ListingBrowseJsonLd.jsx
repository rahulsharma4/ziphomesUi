import { absoluteUrl } from "@/lib/siteMetadata";

/**
 * CollectionPage JSON-LD for browse hubs (server-rendered for static export HTML).
 */
export default function ListingBrowseJsonLd({ path, name, description }) {
  const url = absoluteUrl(path);
  const site = absoluteUrl("/");
  const payload = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    url,
    name,
    description,
    isPartOf: {
      "@type": "WebSite",
      name: "Ziphomz",
      url: site,
    },
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }} />
  );
}
