import Image from "next/image";
import Link from "next/link";

function PlayIcon() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#216BFF] shadow-lg ring-1 ring-white/80">
        <svg className="ml-0.5 h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M8 5v14l11-7L8 5z" />
        </svg>
      </span>
    </div>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-4 w-4">
      <path
        d="M12 21s-6.716-4.436-9-8.5C1.536 9.5 3.5 6 7 6c2 0 3.25 1.5 5 3.25C13.75 7.5 15 6 17 6c3.5 0 5.464 3.5 4 6.5-2.284 4.064-9 8.5-9 8.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomeListingCard({
  item,
  showVideo,
  showPrice,
  price,
}) {
  const displayPrice = price ?? item.price;
  const href = item?.type?.toLowerCase()?.includes("rent") ? "/india/rent" : "/india/sale";
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/6 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:ring-[#216BFF]/20"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#EEF1F5]">
        <Image
          src={item.image}
          alt=""
          fill
          className="object-cover object-center transition duration-500 group-hover:scale-[1.04]"
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
        />
        <span
          className="pointer-events-none absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#64748B] shadow-md ring-1 ring-black/5 backdrop-blur-sm"
          aria-hidden
        >
          <HeartIcon />
        </span>
        {item.badge && (
          <span className="absolute left-3 top-3 rounded bg-black/70 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
            {item.badge}
          </span>
        )}
        {showVideo && <PlayIcon />}
      </div>
      <div className="p-3.5 sm:p-4">
        {item.type && (
          <p className="text-[12px] font-medium text-[#6B7280]">{item.type}</p>
        )}
        {showPrice && displayPrice && (
          <p className="text-[16px] font-bold text-[#216BFF]">{displayPrice}</p>
        )}
        <p className="text-[15px] font-semibold text-[#1a1a1a] group-hover:text-[#216BFF]">
          {item.name}
        </p>
        <p className="mt-0.5 text-[13px] text-[#6B7280]">{item.meta}</p>
        {item.specs && (
          <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[12px] text-[#6B7280]">
            <span>{item.specs}</span>
          </p>
        )}
      </div>
    </Link>
  );
}
