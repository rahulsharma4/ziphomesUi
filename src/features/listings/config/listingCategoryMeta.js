/**
 * Buy / Rent dropdown category routes — same listing UI, different copy & URLs.
 */

const fmt = (n) => n.toLocaleString();

export const SALE_CATEGORY_SLUGS = [
  "flats-apartments",
  "independent-houses-villas",
  "plots-land",
  "builder-floors",
];

export const RENT_CATEGORY_SLUGS = ["flats", "rooms-pg", "houses"];

const sale = {
  "flats-apartments": {
    segmentLabel: "Flats / Apartments",
    headline: (total) => `${fmt(total)} flats and apartments for sale in India`,
    pageTitle: "Flats & Apartments for Sale in India | Ziphomz",
    description: "Browse apartment and flat listings for sale on Ziphomz.",
  },
  "independent-houses-villas": {
    segmentLabel: "Houses & Villas",
    headline: (total) =>
      `${fmt(total)} independent houses and villas for sale in India`,
    pageTitle: "Independent Houses & Villas for Sale | Ziphomz",
    description: "Browse independent houses, bungalows, and villa listings.",
  },
  "plots-land": {
    segmentLabel: "Plots / Land",
    headline: (total) => `${fmt(total)} plots and land for sale in India`,
    pageTitle: "Plots & Land for Sale in India | Ziphomz",
    description: "Browse residential land and plot listings across India.",
  },
  "builder-floors": {
    segmentLabel: "Builder floors",
    headline: (total) => `${fmt(total)} builder floor homes for sale in India`,
    pageTitle: "Builder Floors for Sale in India | Ziphomz",
    description: "Browse builder floor apartments and low-rise unit listings.",
  },
};

const rent = {
  flats: {
    segmentLabel: "Flats",
    headline: (total) => `${fmt(total)} flats for rent in India`,
    pageTitle: "Flats for Rent in India | Ziphomz",
    description: "Browse flat and apartment rental listings on Ziphomz.",
  },
  "rooms-pg": {
    segmentLabel: "Rooms / PG",
    headline: (total) => `${fmt(total)} rooms and PGs for rent in India`,
    pageTitle: "Rooms & PG for Rent in India | Ziphomz",
    description: "Single rooms, shared homes, and PG rental listings.",
  },
  houses: {
    segmentLabel: "Houses",
    headline: (total) => `${fmt(total)} houses for rent in India`,
    pageTitle: "Houses for Rent in India | Ziphomz",
    description: "Independent houses and row homes for rent.",
  },
};

export function isValidSaleCategory(slug) {
  return SALE_CATEGORY_SLUGS.includes(slug);
}

export function isValidRentCategory(slug) {
  return RENT_CATEGORY_SLUGS.includes(slug);
}

export function getSaleCategoryMeta(slug) {
  return sale[slug] ?? null;
}

export function getRentCategoryMeta(slug) {
  return rent[slug] ?? null;
}

/**
 * Map UI category slugs to backend-supported `type` filter values.
 * Backend currently supports: flat | house | villa | plot | builder_floor | pg
 * @param {"sale"|"rent"} mode
 * @param {string|null} categorySlug
 * @returns {"flat"|"house"|"plot"|null}
 */
export function backendTypeForCategory(mode, categorySlug) {
  const slug = categorySlug != null ? String(categorySlug).trim().toLowerCase() : "";
  if (!slug) return null;

  if (mode === "sale") {
    if (slug === "flats-apartments") return "flat";
    if (slug === "builder-floors") return "builder_floor";
    if (slug === "independent-houses-villas") return "villa";
    if (slug === "plots-land") return "plot";
    return null;
  }

  if (mode === "rent") {
    if (slug === "flats") return "flat";
    if (slug === "rooms-pg") return "pg";
    if (slug === "houses") return "house";
    return null;
  }

  return null;
}
