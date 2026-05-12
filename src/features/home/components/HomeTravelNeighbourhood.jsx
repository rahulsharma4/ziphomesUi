import Image from "next/image";
import Link from "next/link";
import { TRAVEL_NEIGHBOURHOODS } from "@/features/home/data/homeData";
import HomeSectionTitle from "./HomeSectionTitle";

export default function HomeTravelNeighbourhood() {
  return (
    <section className="border-t border-[#EEF1F5] bg-gradient-to-b from-[#F7F9FC] to-white py-10 md:py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 lg:px-0">
        <HomeSectionTitle
          title="Ultimate travel & neighbourhood guides"
          actionLabel="Explore neighbourhoods"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRAVEL_NEIGHBOURHOODS.map((spot) => (
            <Link
              key={spot.title}
              href="/india/explore/neighbourhoods"
              className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/[0.05] transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-[#216BFF]/12"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#E8ECF2]">
                <Image
                  src={spot.image}
                  alt=""
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width:1024px) 50vw, 25vw"
                />
              </div>
              <div className="p-4">
                <h3 className="text-[15px] font-bold text-[#1a1a1a] group-hover:text-[#216BFF]">
                  {spot.title}
                </h3>
                <p className="mt-1 text-[13px] text-[#6B7280]">{spot.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
