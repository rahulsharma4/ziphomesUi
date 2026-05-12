import Image from "next/image";
import Link from "next/link";
import { FEATURED_STORIES, OTHER_READS } from "@/features/home/data/homeData";
import HomeSectionTitle from "./HomeSectionTitle";

export default function HomeStories() {
  const [featured, ...rest] = FEATURED_STORIES;

  return (
    <section className="border-t border-[#EEF1F5] bg-white py-7 md:py-8">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <HomeSectionTitle
          title="Featured stories"
          actionLabel="See all"
          href="/india/news"
        />
        <div className="grid gap-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-6">
          <Link
            href="/india/news"
            className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:ring-[#216BFF]/12"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#E8ECF2]">
              <Image
                src={featured.image}
                alt=""
                fill
                className="object-cover object-center transition duration-300 group-hover:scale-[1.02]"
                sizes="(max-width:1024px) 100vw, 58vw"
              />
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-[12px] font-medium text-[#6B7280]">
                {featured.date}
              </p>
              <h3 className="mt-2 text-[18px] font-bold leading-snug text-[#1a1a1a] group-hover:text-[#216BFF] sm:text-[20px] md:text-[22px]">
                {featured.title}
              </h3>
            </div>
          </Link>
          <div className="flex flex-col gap-3">
            {rest.map((story) => (
              <Link
                key={story.title}
                href="/india/news"
                className="group flex flex-col gap-3 overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white p-2.5 shadow-sm ring-1 ring-black/5 transition hover:shadow-md hover:ring-[#216BFF]/10 sm:flex-row sm:gap-3"
              >
                <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-[#E8ECF2] sm:h-[84px] sm:w-[118px]">
                  <Image
                    src={story.image}
                    alt=""
                    fill
                    className="object-cover object-center transition duration-300 group-hover:scale-[1.03]"
                    sizes="(max-width:640px) 100vw, 118px"
                  />
                </div>
                <div className="min-w-0 flex-1 py-0.5">
                  <p className="text-[12px] text-[#6B7280]">{story.date}</p>
                  <p className="mt-1 text-[15px] font-semibold leading-snug text-[#1a1a1a] group-hover:text-[#216BFF]">
                    {story.title}
                  </p>
                </div>
              </Link>
            ))}
            <div className="mt-1 rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-4">
              <h4 className="text-[13px] font-bold uppercase tracking-wide text-[#64748B]">
                Other reads
              </h4>
              <ul className="mt-3 space-y-3">
                {OTHER_READS.map((r) => (
                  <li key={r.n}>
                    <Link href="/india/news" className="group flex gap-3">
                      <span className="text-[13px] font-bold text-[#216BFF]">
                        {r.n}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="text-[14px] font-medium leading-snug text-[#1a1a1a] group-hover:text-[#216BFF]">
                          {r.title}
                        </span>
                        <span className="mt-1 block text-[12px] text-[#6B7280]">
                          {r.date}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
