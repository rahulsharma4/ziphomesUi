import Image from "next/image";
import Link from "next/link";
import { LAUNCH_REGION_COLUMNS, NEW_LAUNCH_CARDS } from "@/features/home/data/homeData";
import HomeSectionTitle from "./HomeSectionTitle";

export default function HomeLaunches() {
  return (
    <section className="border-t border-[#EEF1F5] bg-[#F2F6FA] py-10 md:py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 lg:px-0">
        <HomeSectionTitle
          title="Latest New Launches"
          actionLabel="See all New Launches"
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {NEW_LAUNCH_CARDS.map((card) => (
            <Link
              key={card.name}
              href="/india/new-launches"
              className="overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-black/[0.05] transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:ring-[#216BFF]/20"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8ECF2]">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 50vw, 20vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                  <span className="rounded-md bg-white/95 px-2 py-1 text-center text-[10px] font-semibold leading-tight text-[#374151]">
                    Sales office review
                    <br />
                    is coming soon
                  </span>
                </div>
              </div>
              <div className="px-3 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                  New launch
                </p>
                <p className="mt-1 text-[13px] font-semibold leading-snug text-[#1a1a1a] hover:text-[#216BFF]">
                  {card.name}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 border-t border-[#E8ECF2] pt-10">
          <h3 className="mb-6 text-[16px] font-bold text-[#1a1a1a]">
            Browse by region &amp; topic
          </h3>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {LAUNCH_REGION_COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="mb-3 text-[12px] font-bold uppercase tracking-wide text-[#6B7280]">
                  {col.heading}
                </p>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <Link
                        href="/india/new-launches"
                        className="text-[14px] text-[#216BFF] hover:underline"
                      >
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
