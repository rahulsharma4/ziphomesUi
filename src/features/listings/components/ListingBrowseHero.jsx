import Image from "next/image";

const SALE_IMG =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85&auto=format&fit=crop";
const RENT_IMG =
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&q=85&auto=format&fit=crop";

export default function ListingBrowseHero({ mode = "sale", title, subtitle }) {
  const isRent = mode === "rent";
  const src = isRent ? RENT_IMG : SALE_IMG;

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative min-h-[180px] w-full sm:min-h-[220px] md:min-h-[240px]">
        <Image
          src={src}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/88 via-[#1e3a5f]/75 to-[#216BFF]/55"
          aria-hidden
        />
        <div className="relative z-10 mx-auto flex min-h-[180px] max-w-[1200px] flex-col justify-center px-4 py-8 sm:min-h-[220px] sm:px-6 sm:py-10 md:min-h-[240px] lg:px-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/75 sm:text-[11px]">
            {isRent ? "Rent" : "Buy"} · India
          </p>
          <h1 className="mt-2 max-w-[28ch] text-balance text-[22px] font-bold leading-tight tracking-tight text-white drop-shadow-sm sm:text-[30px] md:text-[36px]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-white/90 sm:text-[15px] md:text-[16px]">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
