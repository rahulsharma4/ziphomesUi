import Link from "next/link";

export default function OtherCalculatorsSidebar({ tools }) {
  return (
    <aside className="rounded-xl border border-[#E8ECF2] bg-white p-5 shadow-sm">
      <h2 className="text-[15px] font-bold text-[#0f172a]">Other property calculators</h2>
      <ul className="mt-4 space-y-0">
        {tools.map((t) => (
          <li key={t.href} className="border-t border-[#F1F5F9] first:border-t-0 first:pt-0">
            <Link
              href={t.href}
              className="group flex items-start gap-3 py-3.5 transition hover:bg-[#F8FAFC]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[14px] font-semibold text-[#14205A] group-hover:text-[#1e5af0]">
                    {t.title}
                  </span>
                  {t.badge ? (
                    <span className="rounded bg-[#F472B6] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      {t.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 text-[12px] leading-snug text-[#64748B]">{t.sub}</p>
              </div>
              <span
                className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#1e5af0] transition group-hover:border-[#BFDBFE] group-hover:bg-[#EFF6FF]"
                aria-hidden
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
