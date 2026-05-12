import Link from "next/link";

const EXPLORE_BLOCKS = [
  {
    title: "Buy property",
    body: (
      <>
        If you&apos;re looking for your ideal home, Ziphomz is the best place to
        find the latest listings with our user-friendly database of properties
        for sale such as{" "}
        <Link href="/india/sale/flats-apartments" className="font-medium text-[#216BFF] hover:underline">
          Flats &amp; apartments
        </Link>
        ,{" "}
        <Link
          href="/india/sale/independent-houses-villas"
          className="font-medium text-[#216BFF] hover:underline"
        >
          Houses &amp; villas
        </Link>
        ,{" "}
        <Link href="/india/sale/plots-land" className="font-medium text-[#216BFF] hover:underline">
          Plots &amp; land
        </Link>
        , and{" "}
        <Link href="/india/sale/builder-floors" className="font-medium text-[#216BFF] hover:underline">
          Builder floors
        </Link>
        .
      </>
    ),
  },
  {
    title: "Property rentals",
    body: (
      <>
        Dive into the latest rental properties where you can find{" "}
        <Link href="/india/rent/flats" className="font-medium text-[#216BFF] hover:underline">
          Flats for rent
        </Link>
        ,{" "}
        <Link href="/india/rent/rooms-pg" className="font-medium text-[#216BFF] hover:underline">
          Rooms &amp; PG
        </Link>
        , and{" "}
        <Link href="/india/rent/houses" className="font-medium text-[#216BFF] hover:underline">
          Houses for rent
        </Link>
        .
      </>
    ),
  },
  {
    title: "New launches",
    body: (
      <>
        In our{" "}
        <Link href="/india/new-launches" className="font-medium text-[#216BFF] hover:underline">
          New Launch
        </Link>{" "}
        section, find the latest projects in India — filter by possession timeline,
        location, and unit mix.
      </>
    ),
  },
  {
    title: "Explore India",
    body: (
      <>
        Browse{" "}
        <Link href="/india/explore/neighbourhoods" className="font-medium text-[#216BFF] hover:underline">
          Cities &amp; localities
        </Link>{" "}
        and{" "}
        <Link href="/india/explore" className="font-medium text-[#216BFF] hover:underline">
          curated guides
        </Link>{" "}
        to inform your home buying journey.
      </>
    ),
  },
];

const EXPLORE_ICONS = [
  {
    bg: "bg-sky-100 text-sky-700 ring-sky-200/80",
    node: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M11 19a7 7 0 100-14 7 7 0 000 14zM21 21l-4.35-4.35"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    bg: "bg-violet-100 text-violet-700 ring-violet-200/80",
    node: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 10.5V19a1 1 0 001 1h5v-6H4v-3.5zM15 20h5a1 1 0 001-1v-8.5L13 4l-4 3v13h6v-6h-4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    bg: "bg-amber-100 text-amber-800 ring-amber-200/80",
    node: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 20V8l8-5 8 5v12M9 20v-7h6v7"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    bg: "bg-emerald-100 text-emerald-800 ring-emerald-200/80",
    node: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 21s7-5.2 7-11a7 7 0 10-14 0c0 5.8 7 11 7 11z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="2.25" fill="currentColor" />
      </svg>
    ),
  },
];

export function HomeExploreZiphomz() {
  return (
    <section className="border-t border-[#EEF1F5] bg-white py-8 md:py-9">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <h2 className="text-[21px] font-extrabold tracking-[-0.02em] text-[#0f172a] md:text-[22px]">
          Explore Ziphomz
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {EXPLORE_BLOCKS.map((b, i) => (
            <div
              key={b.title}
              className="rounded-2xl border border-[#E8ECF2] bg-[#FAFBFC] p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className={`mb-3 flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${EXPLORE_ICONS[i]?.bg ?? "bg-slate-100 text-slate-700 ring-slate-200/80"}`}
                aria-hidden
              >
                {EXPLORE_ICONS[i]?.node}
              </div>
              <h3 className="text-[15px] font-bold text-[#1a1a1a]">{b.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#4B5563]">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeBeginSearch() {
  return (
    <section className="border-t border-[#EEF1F5] bg-[#F4F7FB] py-8 md:py-9">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <h2 className="text-[21px] font-extrabold tracking-[-0.02em] text-[#0f172a] md:text-[22px]">
          Begin your property search with Ziphomz
        </h2>
        <p className="mt-3 max-w-[920px] text-[14px] leading-[1.7] text-[#4B5563]">
          At Ziphomz, India&apos;s smarter property search experience, discover
          the best way to embark on your real estate journey. Browse through
          thousands of properties for sale and for rent with each listing filled
          with detailed information, maps and photos — across flats, villas, plots,
          builder floors, and commercial inventory.
        </p>
        <p className="mt-3 max-w-[920px] text-[14px] leading-[1.7] text-[#4B5563]">
          Choosing your next home is a difficult decision. We support you with
          tools,{" "}
          <Link href="/india/news" className="font-medium text-[#216BFF] hover:underline">
            property news
          </Link>
          ,{" "}
          <Link href="/guides" className="font-medium text-[#216BFF] hover:underline">
            guides
          </Link>
          , and market insights — so you can search with confidence.
        </p>
      </div>
    </section>
  );
}
