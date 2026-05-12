import Image from "next/image";
import Link from "next/link";
import { FEATURED_PROJECTS } from "@/features/home/data/homeData";
import HomeSectionTitle from "./HomeSectionTitle";

export default function HomeFeaturedProjects() {
  return (
    <section className="bg-gradient-to-b from-white to-[#FAFBFC] py-10 md:py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 lg:px-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#216BFF]">
          INDIA NEW LAUNCHES
        </p>
        <p className="mt-1 text-[15px] font-semibold text-[#374151]">
          Key insights for investors &amp; homebuyers
        </p>
        <div className="mt-6">
          <HomeSectionTitle
            title="Featured projects"
            actionLabel="View all new launches"
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((p) => (
            <Link
              key={p.name}
              href="/india/new-launches"
              className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/[0.05] transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-[#216BFF]/15"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF1F5]">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-[18px] font-bold text-[#1a1a1a] group-hover:text-[#216BFF]">
                  {p.name}
                </h3>
                <p className="mt-1 text-[14px] text-[#6B7280]">{p.meta}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#4B5563]">
                  {p.detail}
                </p>
                <p className="mt-3 text-[14px] font-medium text-[#216BFF]">
                  {p.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
