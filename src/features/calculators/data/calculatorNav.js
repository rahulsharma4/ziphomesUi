/** Routes and copy for property calculator tools (Ziphomz). */

export const CALCULATOR_TOOLS = [
  {
    slug: "eligibility-calculator",
    title: "Eligibility calculator",
    short: "Know your buying options",
    badge: "NEW",
  },
  {
    slug: "stamp-duty-calculator",
    title: "Stamp duty calculator",
    short: "Estimate stamp duty & registration",
  },
  {
    slug: "tdsr-calculator",
    title: "TDSR calculator",
    short: "Check your mortgage limit",
  },
  {
    slug: "msr-calculator",
    title: "EMI-to-income calculator",
    short: "Home loan instalment cap vs income",
  },
  {
    slug: "affordability-calculator",
    title: "Affordability calculator",
    short: "Your property spending power",
  },
  {
    slug: "mortgage-calculator",
    title: "Mortgage calculator",
    short: "Monthly repayments",
  },
  {
    slug: "progressive-payments-calculator",
    title: "Progressive payments calculator",
    short: "New launch payment schedule",
  },
];

export function getOtherTools(excludeSlug) {
  return CALCULATOR_TOOLS.filter((t) => t.slug !== excludeSlug).map((t) => ({
    href: `/india/tools/${t.slug}`,
    title: t.title,
    sub: t.short,
    badge: t.badge,
  }));
}
