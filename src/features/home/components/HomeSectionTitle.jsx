import Link from "next/link";

export default function HomeSectionTitle({
  title,
  actionLabel = "See all",
  href,
  compact = false,
}) {
  const safeHref = !href || href === "#" ? "/sitemap" : href;
  return (
    <div
      className={
        compact
          ? "mb-3 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-2"
          : "mb-4 flex flex-col gap-2 sm:mb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3"
      }
    >
      <div className={compact ? "space-y-1" : "space-y-1.5"}>
        <h2 className="text-[19px] font-extrabold tracking-[-0.02em] text-[#0f172a] sm:text-[21px] md:text-[22px]">
          {title}
        </h2>
        <div
          className={
            compact
              ? "h-0.5 w-9 rounded-full bg-[#216BFF]"
              : "h-1 w-10 rounded-full bg-[#216BFF]"
          }
          aria-hidden
        />
      </div>
      {actionLabel ? (
        <Link
          href={safeHref}
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg px-1 text-[14px] font-semibold text-[#216BFF] transition hover:bg-[#216BFF]/5 hover:underline sm:min-h-0"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
