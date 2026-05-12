import Image from "next/image";
import Link from "next/link";
import { PROMO_CARDS } from "@/features/home/data/homeData";

function IconChart() {
  return (
    <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 19V5M8 17V9M12 15v-3M16 17v-7M20 19V11"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePromoCards() {
  return (
    <section
      className="border-b border-[#E8ECF2] bg-[#F7F9FC] py-6 md:py-7"
      aria-label="Featured tools and launches"
    >
      <div className="mx-auto grid max-w-[1000px] gap-3 px-4 sm:px-6 md:grid-cols-2 md:gap-4">
        {PROMO_CARDS.map((card) =>
          card.variant === "launch" ? (
            <div
              key={card.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white shadow-sm sm:flex-row"
            >
              <div className="relative aspect-4/3 w-full shrink-0 sm:aspect-auto sm:h-auto sm:w-[44%] sm:min-h-[168px]">
                <Image
                  src={card.image}
                  alt="Modern condominium — browse new launches on Ziphomz"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width:768px) 100vw, 300px"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#216BFF]">
                  {card.eyebrow}
                </p>
                <h3 className="mt-1.5 text-[16px] font-bold leading-snug text-[#1a1a1a] md:text-[17px]">
                  {card.title}
                </h3>
                <Link
                  href={card.href}
                  className="mt-3 inline-flex w-fit min-h-[44px] items-center gap-2 rounded-full bg-[#216BFF] px-5 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#1a5ae6]"
                >
                  {card.cta}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          ) : (
            <div
              key={card.title}
              className="flex flex-col gap-3 rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:gap-4 sm:p-5"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#216BFF] ring-1 ring-[#216BFF]/15">
                <IconChart />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[16px] font-bold text-[#1a1a1a] md:text-[17px]">
                  {card.title}
                </h3>
                {card.subtitle ? (
                  <p className="mt-1 text-[13px] leading-relaxed text-[#64748B]">
                    {card.subtitle}
                  </p>
                ) : null}
                <Link
                  href={card.href}
                  className="mt-3 inline-flex min-h-[44px] items-center rounded-full bg-[#EFF6FF] px-4 py-2 text-[14px] font-semibold text-[#216BFF] ring-1 ring-[#BFDBFE] transition hover:bg-[#216BFF] hover:text-white"
                >
                  {card.cta}
                </Link>
              </div>
            </div>
          ),
        )}
      </div>
    </section>
  );
}
