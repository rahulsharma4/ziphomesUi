/** Mock residential sale listings for /india/sale (UI only). */

export const PER_PAGE = 8;

const IMG = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

const METRO = [
  "Andheri",
  "Rohini",
  "Whitefield",
  "Goregaon",
  "Sector 18 Noida",
  "HSR Layout",
  "Koramangala",
  "Powai",
  "Kandivali",
  "Dwarka",
  "Bandra",
  "Indiranagar",
];

const base = [
  {
    priceDisplay: "₹1.2 Cr",
    title: "Spacious 3 BHK with city view",
    address: "Society Rd, Andheri West · 12th floor",
    beds: 3,
    baths: 2,
    sqft: "1,250 sqft",
    district: "Mumbai · Andheri West",
    tenure: "Leasehold",
    badges: [{ label: "New", tone: "blue" }, { label: "Exclusive", tone: "pink" }],
    images: [
      IMG("1600585154340-be6161a56a0c"),
      IMG("1600566753190-17f0baa2a6c3"),
      IMG("1600607687644-c7171b42498f"),
    ],
    agent: { name: "Aditi Sharma", initials: "AS" },
  },
  {
    priceDisplay: "₹50 L",
    title: "2 BHK builder floor",
    address: "Rohini Sector 24, Delhi",
    beds: 2,
    baths: 2,
    sqft: "950 sqft",
    district: "Delhi · Rohini",
    tenure: "Freehold",
    badges: [{ label: "Verified", tone: "green" }],
    images: [IMG("1600585154526-990dced4db0d"), IMG("1600566752355-35792bedcfea")],
    agent: { name: "Rahul Verma", initials: "RV" },
  },
  {
    priceDisplay: "₹3.5 Cr",
    title: "Premium apartment corner unit",
    address: "Near Forum Mall, Whitefield",
    beds: 3,
    baths: 3,
    sqft: "1,680 sqft",
    district: "Bangalore · Whitefield",
    tenure: "Freehold",
    badges: [{ label: "Exclusive", tone: "pink" }],
    images: [IMG("1545324418-cc1a3fa10c00"), IMG("1512917774080-9991f1c4c750")],
    agent: { name: "Priya Nair", initials: "PN" },
  },
  {
    priceDisplay: "₹85 L",
    title: "Bright 2 BHK resale",
    address: "DLF Phase 3, Gurugram",
    beds: 2,
    baths: 2,
    sqft: "1,100 sqft",
    district: "Gurugram",
    tenure: "Freehold",
    badges: [{ label: "New", tone: "blue" }],
    images: [IMG("1600585154084-4e5fe7c39198"), IMG("1600607687939-ce8a6c25118c")],
    agent: { name: "Vikram Singh", initials: "VS" },
  },
  {
    priceDisplay: "₹2.1 Cr",
    title: "Lake-view apartment",
    address: "Powai, Mumbai",
    beds: 2,
    baths: 2,
    sqft: "980 sqft",
    district: "Mumbai · Powai",
    tenure: "Leasehold",
    badges: [{ label: "Exclusive", tone: "pink" }],
    images: [IMG("1600585154340-be6161a56a0c"), IMG("1600566753190-17f0baa2a6c3")],
    agent: { name: "Neha Kapoor", initials: "NK" },
  },
  {
    priceDisplay: "₹45 L",
    title: "Residential plot corner",
    address: "Sector 85, Faridabad",
    beds: 0,
    baths: 0,
    sqft: "2,400 sqft plot",
    district: "Faridabad",
    tenure: "Freehold plot",
    badges: [{ label: "New", tone: "blue" }],
    images: [IMG("1600047509807-ba8f99d2cdde"), IMG("1600573472550-8090b5e0745e")],
    agent: { name: "Arjun Mehta", initials: "AM" },
  },
  {
    priceDisplay: "₹65 L",
    title: "Independent floor · park facing",
    address: "Greater Kailash II, Delhi",
    beds: 3,
    baths: 2,
    sqft: "1,320 sqft",
    district: "Delhi · GK II",
    tenure: "Freehold",
    badges: [],
    images: [IMG("1600585154526-990dced4db0d"), IMG("1600607687644-c7171b42498f")],
    agent: { name: "Sanjay Rao", initials: "SR" },
  },
  {
    priceDisplay: "₹4.8 Cr",
    title: "Sea-facing villa",
    address: "Bandra West, Mumbai",
    beds: 4,
    baths: 4,
    sqft: "3,200 sqft",
    district: "Mumbai · Bandra",
    tenure: "Freehold",
    badges: [{ label: "Exclusive", tone: "pink" }],
    images: [IMG("1512917774080-9991f1c4c750"), IMG("1486406146926-c627a92ad1ab")],
    agent: { name: "Meera Iyer", initials: "MI" },
  },
  {
    priceDisplay: "₹95 L",
    title: "Near metro 3 BHK",
    address: "HSR Layout Sector 7, Bangalore",
    beds: 3,
    baths: 2,
    sqft: "1,420 sqft",
    district: "Bangalore · HSR",
    tenure: "Freehold",
    badges: [{ label: "Verified", tone: "green" }],
    images: [IMG("1600585154340-be6161a56a0c"), IMG("1600566753190-17f0baa2a6c3")],
    agent: { name: "Karthik B.", initials: "KB" },
  },
  {
    priceDisplay: "₹1.55 Cr",
    title: "Duplex penthouse",
    address: "Koramangala 5th Block",
    beds: 4,
    baths: 3,
    sqft: "2,100 sqft",
    district: "Bangalore · Koramangala",
    tenure: "Freehold",
    badges: [{ label: "New", tone: "blue" }],
    images: [IMG("1600607687939-ce8a6c25118c"), IMG("1600585154084-4e5fe7c39198")],
    agent: { name: "Ananya Das", initials: "AD" },
  },
  {
    priceDisplay: "₹72 L",
    title: "Affordable 2 BHK",
    address: "Indirapuram, Ghaziabad",
    beds: 2,
    baths: 2,
    sqft: "1,050 sqft",
    district: "Ghaziabad",
    tenure: "Leasehold",
    badges: [],
    images: [IMG("1600566752355-35792bedcfea"), IMG("1600585154526-990dced4db0d")],
    agent: { name: "Ritesh Pandey", initials: "RP" },
  },
  {
    priceDisplay: "₹2.6 Cr",
    title: "Luxury flat sea view",
    address: "Marine Drive, Mumbai",
    beds: 3,
    baths: 3,
    sqft: "1,550 sqft",
    district: "Mumbai · Marine Drive",
    tenure: "Leasehold",
    badges: [{ label: "Exclusive", tone: "pink" }],
    images: [IMG("1545324418-cc1a3fa10c00"), IMG("1600585154340-be6161a56a0c")],
    agent: { name: "Fatima Sheikh", initials: "FS" },
  },
  {
    priceDisplay: "₹38 L",
    title: "Investment plot",
    address: "Sector 150, Noida Expressway",
    beds: 0,
    baths: 0,
    sqft: "1,800 sqft plot",
    district: "Noida",
    tenure: "Freehold plot",
    badges: [{ label: "New", tone: "blue" }],
    images: [IMG("1600047509358-9dc75507daeb"), IMG("1600585154526-990dced4db0d")],
    agent: { name: "Dev Khanna", initials: "DK" },
  },
  {
    priceDisplay: "₹1.05 Cr",
    title: "Modern builder floor",
    address: "Vasant Kunj, Delhi",
    beds: 3,
    baths: 2,
    sqft: "1,180 sqft",
    district: "Delhi · Vasant Kunj",
    tenure: "Freehold",
    badges: [{ label: "Verified", tone: "green" }],
    images: [IMG("1600607687644-c7171b42498f"), IMG("1600566753190-17f0baa2a6c3")],
    agent: { name: "Pooja Gupta", initials: "PG" },
  },
];

function enrichSale(item, i) {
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

  const titleLow = `${item.title} ${item.sqft}`.toLowerCase();
  let propertyType = "Flat";
  if (item.beds === 0 && titleLow.includes("plot")) propertyType = "Plot";
  else if (titleLow.includes("villa")) propertyType = "Villa";
  else if (titleLow.includes("plot")) propertyType = "Plot";
  else if (titleLow.includes("independent") || titleLow.includes("house ·")) propertyType = "House";

  const bhkLabel = item.beds === 0 ? "—" : `${item.beds} BHK`;
  const cardTitle =
    item.beds === 0
      ? `${propertyType === "Plot" ? "Residential plot" : propertyType} in ${locality}`
      : `${bhkLabel} ${propertyType} in ${locality}`;

  const areaDisplay = String(item.sqft).replace(/\bsqft\b/i, "sq ft");

  const furnishingOpts = ["Furnished", "Semi-furnished", "Unfurnished"];
  const furnishing = furnishingOpts[i % furnishingOpts.length];
  const floorText =
    item.beds === 0 ? "—" : `${4 + (i % 9)} of ${12 + (i % 6)} floors`;
  const detailAmenities = ["Parking", "Lift", "Security", "Power backup"];
  const phonePlaceholder = "+91 98XXX XXXXX";
  const detailDescription = `Welcome to this ${cardTitle} in ${city}. This ${propertyType.toLowerCase()} offers about ${areaDisplay} of usable space${
    item.beds ? ` across ${item.beds} bedrooms` : ""
  }. ${locality} is well connected to daily conveniences, schools, and transport corridors. The layout emphasises natural light and ventilation; society maintenance and visitor parking follow standard norms. Ideal for buyers comparing options in this micro-market before committing. Contact the listing agent for a site visit and the latest documentation status.`;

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

export const MOCK_SALE_LISTINGS = base.map((item, i) => ({
  ...enrichSale(item, i),
  id: `listing-${i + 1}`,
  commute: `${4 + (i % 10)} min · ${METRO[i % METRO.length]} metro corridor`,
}));

export const TOTAL_LISTING_COUNT = 12847;
