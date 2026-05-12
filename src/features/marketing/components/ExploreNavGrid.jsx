import Link from "next/link";

function Icon({ name }) {
  const c = "h-6 w-6 text-[#64748B]";
  if (name === "building")
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 21V8l6-4 6 4v13M4 21h16M9 21v-4h2v4M13 21v-4h2v4M9 12h2M9 15h2M13 12h2M13 15h2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  if (name === "crane")
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 21V10l4-2 4 2v11M4 21h16M8 10v11M12 8v4M16 6l2 2v13M14 6h6M17 6v3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  if (name === "condo")
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 21V6l8-3 8 3v15M4 21h16M9 21V10h6v11M9 14h2M13 14h2M9 17h2M13 17h2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  if (name === "map")
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 8l4-2 4 2 4-2 4 2v13l-4-2-4 2-4-2-4 2V8z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  if (name === "train")
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 11V8a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-1M8 21h8M9 17h6M8 7h8M8 11h8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  return (
    <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 11V8a4 4 0 014-4h8a4 4 0 014 4v8a4 4 0 01-4 4H8l-4 4v-4H4a4 4 0 01-4-4v-1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function ExploreNavGrid({ items }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="group flex gap-4 rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-sm transition hover:border-[#216BFF]/35 hover:shadow-md"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] transition group-hover:bg-[#DBEAFE]">
            <Icon name={item.icon} />
          </div>
          <div className="min-w-0">
            <p className="text-[16px] font-bold text-[#0f294a] group-hover:text-[#216BFF]">{item.title}</p>
            <p className="mt-1 text-[13px] leading-snug text-[#64748B]">{item.sub}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
