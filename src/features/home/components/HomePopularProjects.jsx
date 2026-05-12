import Image from "next/image";
import Link from "next/link";
import { POPULAR_PROJECTS } from "@/features/home/data/homeData";
import HomeSectionTitle from "./HomeSectionTitle";

export default function HomePopularProjects() {
  return (
    <section className="bg-white py-6 md:py-7">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <HomeSectionTitle
          title="Popular projects"
          actionLabel="See all"
          href="/india/new-launches"
          compact
        />
        <ul className="mt-0 grid list-none grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {POPULAR_PROJECTS.map((p) => (
            <li key={p.name} className="min-w-0">
              <Link
                href="/india/new-launches"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white shadow-sm ring-1 ring-black/4 transition duration-200 hover:-translate-y-0.5 hover:border-[#216BFF]/25 hover:shadow-md hover:ring-[#216BFF]/12"
              >
                <div className="relative aspect-4/3 w-full overflow-hidden bg-[#E8ECF2]">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    className="object-cover object-center transition duration-300 group-hover:scale-[1.04]"
                    sizes="(max-width:640px) 46vw, (max-width:1024px) 30vw, 280px"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/30 to-transparent"
                    aria-hidden
                  />
                  <span className="absolute bottom-2 left-2 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#0f172a] shadow-sm ring-1 ring-black/5 backdrop-blur-sm">
                    New launch
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3 pt-2">
                  <h3 className="line-clamp-2 text-[14px] font-bold leading-snug text-[#0f172a] group-hover:text-[#216BFF] sm:text-[15px]">
                    {p.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#64748B] sm:text-[12px]">
                    {p.meta}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
