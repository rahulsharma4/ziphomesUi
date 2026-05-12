import Link from "next/link";

const SALE_QUICK = [
  { label: "Flats / apartments", href: "/india/sale/flats-apartments" },
  { label: "Houses / villas", href: "/india/sale/independent-houses-villas" },
  { label: "Plots / land", href: "/india/sale/plots-land" },
  { label: "Builder floors", href: "/india/sale/builder-floors" },
];

const RENT_QUICK = [
  { label: "Flats for rent", href: "/india/rent/flats" },
  { label: "Rooms / PG", href: "/india/rent/rooms-pg" },
  { label: "Houses for rent", href: "/india/rent/houses" },
];

// Display-only chips; backend filters currently support flat | house | plot only.
const PROP_TYPES = ["Flat", "House", "Plot"];

export default function SaleSidebar({ mode = "sale" }) {
  const isRent = mode === "rent";
  const quick = isRent ? RENT_QUICK : SALE_QUICK;

  return (
    <aside className="hidden w-[300px] shrink-0 lg:block">
      <div className="sticky top-[124px] space-y-4">
        <div className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white shadow-sm ring-1 ring-black/[0.04]">
          <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-[#BFDBFE] via-[#E0E7FF] to-[#F0F9FF]">
            <div className="absolute inset-0 opacity-30">
              <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden>
                <path
                  fill="currentColor"
                  className="text-[#216BFF]"
                  d="M40 220 L120 80 L200 140 L280 60 L360 180 L360 260 L40 260 Z"
                />
              </svg>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="rounded-full bg-white/90 px-4 py-2 text-[13px] font-bold text-[#216BFF] shadow-md">
                Map preview
              </span>
            </div>
          </div>
          <div className="border-t border-[#E8ECF2] bg-white p-3">
            <button
              type="button"
              className="w-full rounded-xl bg-[#216BFF] py-3 text-[14px] font-bold text-white shadow-md transition hover:bg-[#1a5ae6]"
            >
              View on map
            </button>
            <p className="mt-2 text-center text-[11px] text-[#94A3B8]">Draw a boundary or search on map</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm">
          <h3 className="text-[14px] font-bold text-[#111827]">
            {isRent ? "Monthly rent (₹)" : "Price range (₹)"}
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <label className="sr-only" htmlFor="price-min">
              Min
            </label>
            <input
              id="price-min"
              type="text"
              placeholder="Min"
              className="rounded-lg border border-[#E5E7EB] px-2.5 py-2 text-[13px] outline-none focus:border-[#216BFF] focus:ring-1 focus:ring-[#216BFF]"
            />
            <label className="sr-only" htmlFor="price-max">
              Max
            </label>
            <input
              id="price-max"
              type="text"
              placeholder="Max"
              className="rounded-lg border border-[#E5E7EB] px-2.5 py-2 text-[13px] outline-none focus:border-[#216BFF] focus:ring-1 focus:ring-[#216BFF]"
            />
          </div>
          <button
            type="button"
            className="mt-3 w-full rounded-lg border border-[#216BFF] bg-white py-2 text-[13px] font-bold text-[#216BFF] transition hover:bg-[#EFF6FF]"
          >
            Apply
          </button>
        </div>

        <div className="rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm">
          <h3 className="text-[14px] font-bold text-[#111827]">Property type</h3>
          <ul className="mt-3 space-y-2.5">
            {PROP_TYPES.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id={`t-${t}`}
                  className="h-4 w-4 rounded border-[#CBD5E1] text-[#216BFF] focus:ring-[#216BFF]"
                />
                <label htmlFor={`t-${t}`} className="text-[14px] font-medium text-[#4B5563]">
                  {t}
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm">
          <h3 className="text-[14px] font-bold text-[#111827]">Quick browse</h3>
          <ul className="mt-3 space-y-2">
            {quick.map((q) => (
              <li key={q.href}>
                <Link href={q.href} className="text-[14px] font-semibold text-[#216BFF] hover:underline">
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
