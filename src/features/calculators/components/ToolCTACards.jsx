import Link from "next/link";

const BRAND = "#1e5af0";

export default function ToolCTACards({ variant = "default" }) {
  const left =
    variant === "mortgage"
      ? {
          title: "Buying your first home?",
          body: "Estimate what you can afford before you shortlist — it takes two minutes.",
          cta: "Calculate affordability",
          href: "/india/tools/affordability-calculator",
        }
      : {
          title: "Buying your first home?",
          body: "See how much you may be able to borrow and what your monthly limits look like.",
          cta: "Calculate affordability",
          href: "/india/tools/affordability-calculator",
        };

  const right =
    variant === "mortgage"
      ? {
          title: "Need help with home loans?",
          body: "Compare scenarios and speak to a mortgage specialist when you are ready.",
          cta: "Talk to an expert",
          href: "/find-agent",
        }
      : {
          title: "Upgrading to your next home?",
          body: "Plan your sale timeline and understand how your next purchase fits your budget.",
          cta: "Calculate my next home",
          href: "/india/tools/eligibility-calculator",
        };

  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2">
      {[left, right].map((c) => (
        <div
          key={c.title}
          className="flex flex-col rounded-xl border border-[#E8ECF2] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:gap-6"
        >
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#64748B]">
            <svg className="h-14 w-14" viewBox="0 0 64 64" fill="none" aria-hidden>
              <rect x="10" y="28" width="44" height="26" rx="3" stroke="currentColor" strokeWidth="2" />
              <path d="M22 28V18l10-8 10 8v10" stroke={BRAND} strokeWidth="2" strokeLinejoin="round" />
              <circle cx="32" cy="20" r="3" fill={BRAND} />
            </svg>
          </div>
          <div className="mt-4 min-w-0 flex-1 sm:mt-0">
            <h3 className="text-[17px] font-bold text-[#0f172a]">{c.title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">{c.body}</p>
            <Link
              href={c.href}
              className="mt-4 inline-flex rounded-lg px-5 py-2.5 text-[14px] font-bold text-white"
              style={{ backgroundColor: BRAND }}
            >
              {c.cta}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
