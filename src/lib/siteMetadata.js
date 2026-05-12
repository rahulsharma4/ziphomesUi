/** Base site URL for canonical / OG (matches metadataBase in root layout). */
export function siteOrigin() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ziphomz.com";
  return String(raw).replace(/\/$/, "");
}

/** Absolute URL for a path starting with `/`. */
export function absoluteUrl(path) {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${siteOrigin()}${p}`;
}
