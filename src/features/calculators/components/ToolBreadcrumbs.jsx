import Link from "next/link";

export default function ToolBreadcrumbs({ items }) {
  return (
    <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.href} className="flex items-center gap-1.5">
            {i > 0 ? <span className="text-[#CBD5E1]">/</span> : null}
            {i === items.length - 1 ? (
              <span className="font-medium text-[#334155]">{it.label}</span>
            ) : (
              <Link href={it.href} className="hover:text-[#1e5af0] hover:underline">
                {it.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
