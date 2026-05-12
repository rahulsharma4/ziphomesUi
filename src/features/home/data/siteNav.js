/**
 * Ziphomz site navigation.
 * `triggerStyle`: reserved for future variants; desktop nav uses pill hover (bg) for all items.
 */

export const SITE_NAV = {
  primary: [
    {
      id: "buy",
      label: "Buy",
      href: "/india/sale",
      triggerStyle: "underline",
      dropdown: {
        type: "saleLinks",
        eyebrow: "RESIDENTIAL FOR SALE",
        links: [
          { label: "Flats / Apartments", href: "/india/sale/flats-apartments" },
          {
            label: "Independent Houses / Villas",
            href: "/india/sale/independent-houses-villas",
          },
          { label: "Plots / Land", href: "/india/sale/plots-land" },
          { label: "Builder Floors", href: "/india/sale/builder-floors" },
        ],
        footerLink: {
          label: "All Residential Property for Sale",
          href: "/india/sale",
        },
      },
    },
    {
      id: "rent",
      label: "Rent",
      href: "/india/rent",
      triggerStyle: "pill",
      dropdown: {
        type: "rentLinks",
        eyebrow: "RESIDENTIAL FOR RENT",
        links: [
          { label: "Flats", href: "/india/rent/flats" },
          { label: "Rooms / PG", href: "/india/rent/rooms-pg" },
          { label: "Houses", href: "/india/rent/houses" },
        ],
        footerLink: {
          label: "All Residential Property for Rent",
          href: "/india/rent",
        },
        featured: {
          title: "Home Finder Map",
          sub: "Rentals by location and budget",
          badge: "NEW",
          href: "/india/rent#finder",
        },
      },
    },
    {
      id: "sell",
      label: "Sell",
      href: "/india/sell",
      triggerStyle: "pill",
      dropdown: {
        type: "sellMegaTwoCol",
        columns: [
          {
            eyebrow: "AS HOME OWNER",
            items: [
              {
                icon: "tag",
                title: "Ziphomz Property Value",
                sub: "Stay updated on your home's value",
                href: "/india/sell/property-value",
              },
              {
                icon: "sofa",
                title: "List Property As Owner",
                sub: "List Your Property To Rent Or Sell",
                href: "/india/sell/owner-listings",
              },
              {
                icon: "person",
                title: "Property Agent Directory",
                sub: "Find trusted property agents",
                href: "/find-agent",
              },
            ],
          },
          {
            eyebrow: "AS AGENT",
            items: [
              {
                icon: "mapPin",
                title: "Advertise With Ziphomz",
                sub: "Discover tools and package options",
                href: "/india/sell/advertise",
              },
              {
                icon: "person",
                title: "Apply as an Agent",
                sub: "Submit your profile for approval",
                href: "/find-agent?apply=1",
              },
            ],
          },
        ],
      },
    },
    {
      id: "findAgent",
      label: "Find Agent",
      href: "/find-agent",
      triggerStyle: "pill",
      dropdown: null,
    },
  ],
  secondary: [
    {
      id: "newLaunches",
      label: "New Launches",
      href: "/india/new-launches",
      triggerStyle: "pill",
      dropdown: {
        type: "promoCard",
        icon: "mapPin",
        title: "New Launches In India",
        sub: "See The Most Recent New Launches To Hit The Market",
        href: "/india/new-launches",
      },
    },
    {
      id: "explore",
      label: "Explore",
      href: "/india/explore",
      triggerStyle: "pill",
      dropdown: {
        type: "exploreGrid",
        items: [
          {
            icon: "mapRoute",
            title: "Explore hub",
            sub: "Cities, localities & guides",
            href: "/india/explore",
          },
          {
            icon: "condo",
            title: "Apartments in India",
            sub: "Discover Flats, Apartments, & Builder Floors",
            href: "/india/explore/condos",
          },
          {
            icon: "building",
            title: "Houses & Villas",
            sub: "Independent Homes And Gated Community Living",
            href: "/india/sale/independent-houses-villas",
          },
          {
            icon: "mapRoute",
            title: "Plots & Land",
            sub: "Residential Plots And Land Parcels",
            href: "/india/sale/plots-land",
          },
          {
            icon: "mapRoute",
            title: "Cities & Localities",
            sub: "Find A Neighbourhood You'll Love To Live In",
            href: "/india/explore",
          },
          {
            icon: "mapPin",
            title: "City directory",
            sub: "Live data from listings",
            href: "/india/explore/cities",
          },
          {
            icon: "mapPin",
            title: "Neighbourhood directory",
            sub: "Localities with live listings",
            href: "/india/explore/neighbourhoods",
          },
        ],
      },
    },
    {
      id: "calculators",
      label: "Calculators",
      href: "/india/tools",
      triggerStyle: "underline",
      dropdown: {
        type: "calculatorGrid",
        footerLink: {
          label: "All property calculators",
          href: "/india/tools",
        },
        columns: [
          [
            {
              title: "Eligibility Calculator",
              sub: "Know Your Buying Options",
              badge: "NEW",
              href: "/india/tools/eligibility-calculator",
            },
            {
              title: "Stamp Duty Calculator",
              sub: "Estimate Registration And Stamp Duty",
              href: "/india/tools/stamp-duty-calculator",
            },
            {
              title: "TDSR Calculator",
              sub: "Check Mortgage Limit For All Property",
              href: "/india/tools/tdsr-calculator",
            },
            {
              title: "EMI-to-income Calculator",
              sub: "Check Your Home Loan Limit",
              href: "/india/tools/msr-calculator",
            },
          ],
          [
            {
              title: "Affordability Calculator",
              sub: "Find Out Your Property Spending Power",
              href: "/india/tools/affordability-calculator",
            },
            {
              title: "Mortgage Calculator",
              sub: "Calculate Your Home Loan Repayments",
              href: "/india/tools/mortgage-calculator",
            },
            {
              title: "Progressive Payments Calculator",
              sub: "Get An Easy Breakdown Of Your Payments",
              href: "/india/tools/progressive-payments-calculator",
            },
          ],
        ],
      },
    },
    {
      id: "commercial",
      label: "Commercial",
      href: "/india/commercial",
      triggerStyle: "pill",
      dropdown: {
        type: "commercialTwoCol",
        columns: [
          {
            eyebrow: "COMMERCIAL FOR SALE",
            links: [
              { label: "Shops For Sale", href: "/india/commercial?listing_type=sale&type=shop" },
              { label: "Retail For Sale", href: "/india/commercial?listing_type=sale&type=retail" },
              { label: "Offices For Sale", href: "/india/commercial?listing_type=sale&type=office" },
              { label: "Industrial For Sale", href: "/india/commercial?listing_type=sale&type=industrial" },
              { label: "Warehouses For Sale", href: "/india/commercial?listing_type=sale&type=warehouse" },
            ],
            footerLink: {
              label: "All Commercial Property For Sale",
              href: "/india/commercial?listing_type=sale",
            },
          },
          {
            eyebrow: "COMMERCIAL FOR RENT",
            links: [
              { label: "Shops For Rent", href: "/india/commercial?listing_type=rent&type=shop" },
              { label: "Retail For Rent", href: "/india/commercial?listing_type=rent&type=retail" },
              { label: "Offices For Rent", href: "/india/commercial?listing_type=rent&type=office" },
              { label: "Industrial For Rent", href: "/india/commercial?listing_type=rent&type=industrial" },
              { label: "Warehouses For Rent", href: "/india/commercial?listing_type=rent&type=warehouse" },
            ],
            footerLink: {
              label: "All Commercial Property For Rent",
              href: "/india/commercial?listing_type=rent",
            },
          },
        ],
      },
    },
    {
      id: "news",
      label: "News",
      href: "/india/news",
      triggerStyle: "underline",
      dropdown: {
        type: "newsCard",
        icon: "newspaper",
        title: "Insider",
        sub: "Property News, Guides And Insights",
        href: "/india/news",
      },
    },
    {
      id: "agentTools",
      label: "Agent Tools",
      href: "/find-agent",
      triggerStyle: "pill",
      dropdown: null,
    },
  ],
  utilities: [
    { id: "favourites", label: "Favourites", href: "/favourites" },
    { id: "searchHistory", label: "Search history", href: "/search-history" },
  ],
};

/** Flat list for mobile drawer iteration order */
export function getAllNavItems() {
  return [...SITE_NAV.primary, ...SITE_NAV.secondary];
}

function linksFromSecondaryDropdown(item) {
  const d = item.dropdown;
  if (!d) {
    return [{ label: item.label, href: item.href, meta: null }];
  }
  switch (d.type) {
    case "promoCard":
      return [{ label: d.title, href: d.href, meta: d.sub }];
    case "exploreGrid":
      return d.items.map((row) => ({
        label: row.title,
        href: row.href,
        meta: row.sub,
      }));
    case "calculatorGrid": {
      const rows = d.columns.flat().map((row) => ({
        label: row.title,
        href: row.href,
        meta: row.sub,
      }));
      if (d.footerLink) {
        rows.push({
          label: d.footerLink.label,
          href: d.footerLink.href,
          meta: "All calculators",
        });
      }
      return rows;
    }
    case "commercialTwoCol":
      return d.columns.flatMap((col) => [
        ...col.links.map((l) => ({
          label: l.label,
          href: l.href,
          meta: col.eyebrow,
        })),
        {
          label: col.footerLink.label,
          href: col.footerLink.href,
          meta: col.eyebrow,
        },
      ]);
    case "newsCard":
      return [{ label: d.title, href: d.href, meta: d.sub }];
    default:
      return [{ label: item.label, href: item.href, meta: null }];
  }
}

/** Sections for the public `/menu` hub (mirrors desktop secondary mega-menus). */
export function getSiteMenuSections() {
  return SITE_NAV.secondary.map((item) => ({
    id: item.id,
    title: item.label,
    links: linksFromSecondaryDropdown(item),
  }));
}
