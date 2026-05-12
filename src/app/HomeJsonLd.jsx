const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ziphomz.com";

export default function HomeJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Ziphomz",
        url: siteUrl,
        description:
          "Search homes for sale and rent in India — apartments, villas, plots, new launches, and rentals on Ziphomz.",
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Ziphomz",
        url: siteUrl,
        logo: `${siteUrl}/favicon.svg`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
