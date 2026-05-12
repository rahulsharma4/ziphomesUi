import Link from "next/link";

function pageItems(page, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const set = new Set([
    1,
    total,
    page,
    page - 1,
    page + 1,
    page - 2,
    page + 2,
  ]);
  return [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
}

export default function SalePagination({
  page,
  totalPages,
  basePath = "/india/sale",
  query = "property_segments=residential&rental_type=all",
}) {
  if (totalPages <= 1) return null;

  const nums = pageItems(page, totalPages);
  const withEllipsis = [];
  for (let i = 0; i < nums.length; i++) {
    if (i > 0 && nums[i] - nums[i - 1] > 1) {
      withEllipsis.push("…");
    }
    withEllipsis.push(nums[i]);
  }

  const href = (p) => `${basePath}?page_num=${p}&${query}`;

  return (
    <nav
      className="mt-10 flex flex-wrap items-center justify-center gap-1"
      aria-label="Pagination"
    >
      {page > 1 ? (
        <Link
          href={href(page - 1)}
          className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#E8ECF2] bg-white px-3 text-[14px] font-medium text-[#374151] transition hover:border-[#216BFF] hover:text-[#216BFF]"
        >
          Previous
        </Link>
      ) : (
        <span className="flex min-h-[40px] min-w-[40px] cursor-not-allowed items-center justify-center rounded-lg border border-transparent px-3 text-[14px] text-[#D1D5DB]">
          Previous
        </span>
      )}

      {withEllipsis.map((p, idx) =>
        p === "…" ? (
          <span key={`e-${idx}`} className="px-2 text-[#9CA3AF]">
            …
          </span>
        ) : (
          <Link
            key={p}
            href={href(p)}
            className={`flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border px-3 text-[14px] font-semibold transition ${
              p === page
                ? "border-[#216BFF] bg-[#216BFF] text-white"
                : "border-[#E8ECF2] bg-white text-[#374151] hover:border-[#216BFF]/50 hover:text-[#216BFF]"
            }`}
          >
            {p}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link
          href={href(page + 1)}
          className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#E8ECF2] bg-white px-3 text-[14px] font-medium text-[#374151] transition hover:border-[#216BFF] hover:text-[#216BFF]"
        >
          Next
        </Link>
      ) : (
        <span className="flex min-h-[40px] min-w-[40px] cursor-not-allowed items-center justify-center rounded-lg border border-transparent px-3 text-[14px] text-[#D1D5DB]">
          Next
        </span>
      )}
    </nav>
  );
}
