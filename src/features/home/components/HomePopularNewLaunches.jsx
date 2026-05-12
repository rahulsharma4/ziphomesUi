import Image from "next/image";
import Link from "next/link";
import { POPULAR_NEW_PROJECTS } from "@/features/home/data/homeData";
import HomeSectionTitle from "./HomeSectionTitle";

export default function HomePopularNewLaunches() {
  return (
    <section className="border-t border-[#EEF1F5] bg-white py-10 md:py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 lg:px-0">
        <HomeSectionTitle
          title="Popular new projects"
          actionLabel="See all new launches"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_NEW_PROJECTS.map((p) => (
            <Link
              key={p.name}
              href="/india/new-launches"
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/[0.05] transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:ring-[#216BFF]/15"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8ECF2]">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width:1024px) 50vw, 25vw"
                />
              </div>
              <div className="p-4">
                <h3 className="text-[15px] font-bold leading-snug text-[#1a1a1a] group-hover:text-[#216BFF]">
                  {p.name}
                </h3>
                <p className="mt-1 text-[13px] text-[#6B7280]">{p.meta}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
