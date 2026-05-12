/** Mock residential rent listings for /india/rent (UI only). */

export const PER_PAGE = 8;

const IMG = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

const METRO = [
  "Andheri",
  "Rohini",
  "Whitefield",
  "Sector 62",
  "Indiranagar",
  "Dwarka",
  "Powai",
  "HSR Layout",
  "Koramangala",
  "Malad",
];

const base = [
  {
    priceDisplay: "₹25,000/mo",
    title: "Semi-furnished 2 BHK · Bright",
    address: "Andheri West, Mumbai · 8th floor",
    beds: 2,
    baths: 2,
    sqft: "920 sqft",
    district: "Mumbai · Andheri West",
    tenure: "Apartment",
    badges: [{ label: "New", tone: "blue" }],
    images: [IMG("1600585154340-be6161a56a0c"), IMG("1600566753190-17f0baa2a6c3")],
    agent: { name: "Aditi Sharma", initials: "AS" },
  },
  {
    priceDisplay: "₹18,000/mo",
    title: "Spacious 3 BHK near metro",
    address: "Rohini Sector 18, Delhi",
    beds: 3,
    baths: 2,
    sqft: "1,100 sqft",
    district: "Delhi · Rohini",
    tenure: "Apartment",
    badges: [{ label: "Verified", tone: "green" }],
    images: [IMG("1600585154526-990dced4db0d"), IMG("1600607687939-ce8a6c25118c")],
    agent: { name: "Rahul Verma", initials: "RV" },
  },
  {
    priceDisplay: "₹42,000/mo",
    title: "Premium flat · Pool view",
    address: "Whitefield, Bangalore",
    beds: 3,
    baths: 2,
    sqft: "1,280 sqft",
    district: "Bangalore · Whitefield",
    tenure: "Apartment",
    badges: [{ label: "Exclusive", tone: "pink" }],
    images: [IMG("1545324418-cc1a3fa10c00"), IMG("1512917774080-9991f1c4c750")],
    agent: { name: "Priya Nair", initials: "PN" },
  },
  {
    priceDisplay: "₹12,500/mo",
    title: "Compact 1 BHK",
    address: "Indirapuram, Ghaziabad",
    beds: 1,
    baths: 1,
    sqft: "650 sqft",
    district: "Ghaziabad",
    tenure: "Apartment",
    badges: [],
    images: [IMG("1600585154084-4e5fe7c39198"), IMG("1600607687644-c7171b42498f")],
    agent: { name: "Vikram Singh", initials: "VS" },
  },
  {
    priceDisplay: "₹22,000/mo",
    title: "Family 3 BHK",
    address: "Sector 51, Gurugram",
    beds: 3,
    baths: 2,
    sqft: "1,240 sqft",
    district: "Gurugram",
    tenure: "Apartment",
    badges: [{ label: "New", tone: "blue" }],
    images: [IMG("1600573472550-8090b5e0745e"), IMG("1600047509807-ba8f99d2cdde")],
    agent: { name: "Neha Kapoor", initials: "NK" },
  },
  {
    priceDisplay: "₹9,500/mo",
    title: "Single room · PG style",
    address: "Koramangala 4th Block",
    beds: 1,
    baths: 1,
    sqft: "180 sqft",
    district: "Bangalore · Koramangala",
    tenure: "Room",
    badges: [{ label: "PG", tone: "green" }],
    images: [IMG("1600566752355-35792bedcfea"), IMG("1600585154526-990dced4db0d")],
    agent: { name: "Karthik B.", initials: "KB" },
  },
  {
    priceDisplay: "₹55,000/mo",
    title: "Independent house · Garden",
    address: "Jubilee Hills, Hyderabad",
    beds: 4,
    baths: 3,
    sqft: "2,400 sqft",
    district: "Hyderabad",
    tenure: "House",
    badges: [{ label: "Exclusive", tone: "pink" }],
    images: [IMG("1600607687939-ce8a6c25118c"), IMG("1600585154340-be6161a56a0c")],
    agent: { name: "Sanjay Rao", initials: "SR" },
  },
  {
    priceDisplay: "₹15,000/mo",
    title: "2 BHK builder floor",
    address: "Dwarka Sector 12, Delhi",
    beds: 2,
    baths: 2,
    sqft: "900 sqft",
    district: "Delhi · Dwarka",
    tenure: "Builder floor",
    badges: [],
    images: [IMG("1600047509358-9dc75507daeb"), IMG("1600585154526-990dced4db0d")],
    agent: { name: "Pooja Gupta", initials: "PG" },
  },
  {
    priceDisplay: "₹35,000/mo",
    title: "Sea-facing 3 BHK",
    address: "Bandra West, Mumbai",
    beds: 3,
    baths: 3,
    sqft: "1,450 sqft",
    district: "Mumbai · Bandra",
    tenure: "Apartment",
    badges: [{ label: "Verified", tone: "green" }],
    images: [IMG("1512917774080-9991f1c4c750"), IMG("1486406146926-c627a92ad1ab")],
    agent: { name: "Meera Iyer", initials: "MI" },
  },
  {
    priceDisplay: "₹11,000/mo",
    title: "Shared flat · 2 rooms",
    address: "HSR Layout Sector 2",
    beds: 1,
    baths: 1,
    sqft: "Room in flat",
    district: "Bangalore · HSR",
    tenure: "Room",
    badges: [{ label: "Room", tone: "blue" }],
    images: [IMG("1600585154340-be6161a56a0c"), IMG("1600566753190-17f0baa2a6c3")],
    agent: { name: "Ananya Das", initials: "AD" },
  },
];

function enrichRent(item, i) {
  const d = item.district || "";
  let city = "";
  let locality = "";
  if (d.includes("·")) {
    const parts = d.split("·").map((s) => s.trim());
    city = parts[0] || "";
    locality = parts[1] || parts[0] || "";
  } else {
    city = d || "India";
    locality = item.address?.split(",")[0]?.trim() || d || city;
  }

  const tenure = item.tenure || "";
  let propertyType = "Flat";
  if (tenure === "House") propertyType = "House";
  else if (tenure === "Room") propertyType = "Flat";
  else if (/villa/i.test(item.title)) propertyType = "Villa";

  const bhkLabel = item.beds === 0 ? "—" : `${item.beds} BHK`;
  const cardTitle =
    tenure === "Room" ? item.title : `${bhkLabel} ${propertyType} in ${locality}`;

  const areaDisplay = String(item.sqft).replace(/\bsqft\b/i, "sq ft");

  const furnishingOpts = ["Furnished", "Semi-furnished", "Unfurnished"];
  const furnishing = furnishingOpts[i % furnishingOpts.length];
  const floorText = tenure === "Room" ? "3 of 4 (shared)" : `${3 + (i % 8)} of ${10 + (i % 5)} floors`;
  const detailAmenities = ["Parking", "Lift", "Security", "Power backup"];
  const phonePlaceholder = "+91 98XXX XXXXX";
  const detailDescription = `This ${cardTitle} in ${city} is available for rent at ${item.priceDisplay}. The ${propertyType.toLowerCase()} offers about ${areaDisplay}${
    item.beds ? ` with ${item.beds} bedrooms` : ""
  }. ${locality} keeps you close to offices, groceries, and metro access where applicable. Society amenities and security are as per community norms. Schedule a visit with the listing agent to confirm availability, deposit terms, and move-in timeline.`;

  return {
    ...item,
    city,
    locality,
    propertyType,
    bhkLabel,
    cardTitle,
    areaDisplay,
    furnishing,
    floorText,
    detailAmenities,
    phonePlaceholder,
    detailDescription,
  };
}

export const MOCK_RENT_LISTINGS = base.map((item, i) => ({
  ...enrichRent(item, i),
  id: `rent-${i + 1}`,
  commute: `${3 + (i % 9)} min · ${METRO[i % METRO.length]} metro corridor`,
}));

export const TOTAL_RENT_LISTING_COUNT = 4821;

export function getRentListingsForPage(page) {
  const start = (Math.max(1, page) - 1) * PER_PAGE;
  const n = MOCK_RENT_LISTINGS.length;
  return Array.from({ length: PER_PAGE }, (_, i) => {
    const src = MOCK_RENT_LISTINGS[(start + i) % n];
    return { ...src, id: `rent-${start + i + 1}` };
  });
}
