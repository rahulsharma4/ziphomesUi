/** Static copy & lists for marketing / directory pages (Ziphomz). */

export const BRAND_BLUE = "#216BFF";
export const NAVY = "#0f294a";

const u = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const NEW_LAUNCH_PROJECTS = [
  {
    name: "Skyline Residency",
    district: "Mumbai · Andheri",
    price: "From ₹1.2 Cr",
    tenure: "Leasehold",
    tag: "New",
    image: u("1512917774080-9991f1c4c750"),
  },
  {
    name: "Green Valley Towers",
    district: "Bangalore · Whitefield",
    price: "From ₹85 L",
    tenure: "Freehold",
    tag: "New",
    image: u("1545324418-cc1a3fa10c00"),
  },
  {
    name: "Marina Heights",
    district: "Mumbai · Worli",
    price: "From ₹3.5 Cr",
    tenure: "Leasehold",
    tag: "TOP Soon",
    image: u("1503387762-592deb58ef4e"),
  },
  {
    name: "Lakeview Gardens",
    district: "Hyderabad · Gachibowli",
    price: "From ₹95 L",
    tenure: "Freehold",
    tag: "Hot",
    image: u("1600607687939-ce8a6c25118c"),
  },
  {
    name: "Urban Crest",
    district: "Delhi NCR · Noida",
    price: "From ₹72 L",
    tenure: "Leasehold",
    tag: "New",
    image: u("1600585154340-be6161a56a0c"),
  },
  {
    name: "Sunrise Estates",
    district: "Pune · Hinjewadi",
    price: "From ₹68 L",
    tenure: "Freehold",
    tag: "New",
    image: u("1600566753190-17f0baa2a6c3"),
  },
  {
    name: "Elevation One",
    district: "Bangalore · Koramangala",
    price: "From ₹1.55 Cr",
    tenure: "Freehold",
    tag: "Preview",
    image: u("1600585154526-990dced4db0d"),
  },
  {
    name: "The Meridian",
    district: "Chennai · OMR",
    price: "From ₹2.1 Cr",
    tenure: "Freehold",
    tag: "Exclusive",
    image: u("1449824913935-59a10b8d2000"),
  },
];

export const NEWS_ARTICLES = [
  {
    id: "1",
    title: "Metro rail expansions: what they mean for nearby property demand",
    excerpt: "How connectivity projects influence buyer interest across major cities.",
    date: "Apr 2026",
    category: "Market Trends",
    image: u("1560518883-ce09059eeffa"),
    featured: true,
  },
  {
    id: "2",
    title: "Affordable housing schemes: eligibility checklist for first-time buyers",
    excerpt: "Key documents and income norms before you shortlist projects.",
    date: "Mar 2026",
    category: "Policy",
    image: u("1600585154084-4e5fe7c39198"),
    featured: true,
  },
  {
    id: "3",
    title: "Mortgage checklist: fixed vs floating home loans",
    excerpt: "Simple framework to compare packages with EMI and tenure in mind.",
    date: "Mar 2026",
    category: "Mortgage",
    image: u("1554224154-26032ffc0d07"),
    featured: false,
  },
  {
    id: "4",
    title: "Tier-1 vs tier-2 cities: where are listings moving fastest?",
    excerpt: "Volume and price signals across India’s major housing markets.",
    date: "Feb 2026",
    category: "Insights",
    image: u("1486406146926-c627a92ad1ab"),
    featured: false,
  },
];

export const COMMERCIAL_LISTINGS = [
  {
    price: "₹12.3 Cr",
    name: "High-street retail · Connaught Place",
    type: "Retail",
    sqft: "2,500 sqft",
    image: u("1489515217757-5fd1f406e856"),
  },
  {
    price: "₹8.5 L/mo",
    name: "Grade-A office floor · BKC",
    type: "Office",
    sqft: "3,200 sqft",
    image: u("1497366214678-e3f97329af1c"),
  },
  {
    price: "₹4.2 Cr",
    name: "Industrial shed · outskirts Pune",
    type: "Industrial",
    sqft: "4,800 sqft",
    image: u("1581092160562-40f08f2b0c5e"),
  },
  {
    price: "₹18 L/mo",
    name: "Mall-facing retail · Koramangala",
    type: "Retail",
    sqft: "1,800 sqft",
    image: u("1441986300917-64674bd600d8"),
  },
];

export const NEIGHBOURHOODS = [
  { label: "Andheri", image: u("1449824913935-59a10b8d2000") },
  { label: "Rohini", image: u("1600585154340-be6161a56a0c") },
  { label: "Whitefield", image: u("1600566753190-17f0baa2a6c3") },
  { label: "Bandra", image: u("1600585154526-990dced4db0d") },
  { label: "Koramangala", image: u("1600585154084-4e5fe7c39198") },
  { label: "HSR Layout", image: u("1600607687939-ce8a6c25118c") },
  { label: "Sector 18 Noida", image: u("1503387762-592deb58ef4e") },
  { label: "Golf Course Road", image: u("1600047509807-ba8f99d2cdde") },
  { label: "Powai", image: u("1489515217757-5fd1f406e856") },
  { label: "Indiranagar", image: u("1436491868662-623037e99ae7") },
  { label: "Dwarka", image: u("1600585152911-dfcbec067ce5") },
  { label: "Goregaon", image: u("1514565131-fce8801e5785") },
  { label: "Malad", image: u("1600566752355-35792bedcfea") },
  { label: "Jayanagar", image: u("1564013799919-ab600027ffc6") },
  { label: "Baner", image: u("1506905925346-21bda4d32df4") },
  { label: "Kolkata · Salt Lake", image: u("1600585154363-67eb9e2e2099") },
  { label: "Gachibowli", image: u("1600573472550-8090b5e0745e") },
  { label: "Kondapur", image: u("1600607687644-c7171b42498f") },
  { label: "Anna Nagar", image: u("1514565131-fce8801e5785") },
  { label: "Velachery", image: u("1558618666-fcd25c85cd64") },
];

export const EXPLORE_LINKS = [
  {
    title: "Flats & apartments",
    sub: "Browse apartments and builder-connected inventory",
    href: "/india/sale/flats-apartments",
    icon: "condo",
  },
  {
    title: "Houses & villas",
    sub: "Independent homes and low-rise living",
    href: "/india/sale/independent-houses-villas",
    icon: "building",
  },
  {
    title: "Plots & land",
    sub: "Residential plots across major cities",
    href: "/india/sale/plots-land",
    icon: "crane",
  },
  {
    title: "Cities & localities",
    sub: "Live cities from listings — open sale or rent with one tap",
    href: "/india/explore/cities",
    icon: "map",
  },
];
