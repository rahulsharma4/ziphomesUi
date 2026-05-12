export default function robots() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ziphomz.com";
  const base = String(siteUrl).replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard", "/login", "/register"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}

// Required for `output: "export"` builds (static HTML export).
export const dynamic = "force-static";

