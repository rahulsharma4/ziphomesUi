import Link from "next/link";

const SALE_LINKS = {
  areas: [
    { label: "Mumbai", href: "/india/sale" },
    { label: "Delhi", href: "/india/sale" },
    { label: "Bangalore", href: "/india/sale" },
    { label: "Hyderabad", href: "/india/sale" },
    { label: "Gurugram", href: "/india/sale" },
    { label: "Pune", href: "/india/sale" },
  ],
  types: [
    { label: "Flats / apartments", href: "/india/sale/flats-apartments" },
    { label: "Houses / villas", href: "/india/sale/independent-houses-villas" },
    { label: "Plots / land", href: "/india/sale/plots-land" },
    { label: "Builder floors", href: "/india/sale/builder-floors" },
  ],
};

const RENT_LINKS = {
  areas: [
    { label: "Andheri", href: "/india/rent" },
    { label: "Rohini", href: "/india/rent" },
    { label: "Whitefield", href: "/india/rent" },
    { label: "Bandra", href: "/india/rent" },
    { label: "Koramangala", href: "/india/rent" },
    { label: "Sector 62 Noida", href: "/india/rent" },
  ],
  types: [
    { label: "Flats", href: "/india/rent/flats" },
    { label: "Rooms / PG", href: "/india/rent/rooms-pg" },
    { label: "Houses", href: "/india/rent/houses" },
  ],
};

export default function ListingExploreFooter({ mode = "sale" }) {
  const isRent = mode === "rent";
  const { areas, types } = isRent ? RENT_LINKS : SALE_LINKS;

  return (
    <section className="border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-[20px] font-bold text-[#0f294a]">Explore more on Ziphomz</h2>
        <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-[#6B7280]">
          {isRent
            ? "Narrow down by city or property type — all listings are refreshed regularly for serious seekers."
            : "Shortlist by locality or segment — from affordable flats to premium apartments and villas."}
        </p>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
              Popular areas
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a.label}>
                  <Link
                    href={a.href}
                    className="inline-flex rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3.5 py-1.5 text-[13px] font-semibold text-[#334155] transition hover:border-[#216BFF]/40 hover:text-[#216BFF]"
                  >
                    {a.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
              Property types
            </h3>
            <ul className="mt-4 space-y-2">
              {types.map((t) => (
                <li key={t.label}>
                  <Link href={t.href} className="text-[14px] font-semibold text-[#216BFF] hover:underline">
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
