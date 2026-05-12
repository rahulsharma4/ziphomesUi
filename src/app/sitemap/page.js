import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";

export const metadata = {
  title: "Sitemap",
  description: "Browse key sections and tools on Ziphomz.",
};

const SECTIONS = [
  {
    heading: "Search",
    links: [
      { label: "Buy (all)", href: "/india/sale" },
      { label: "Rent (all)", href: "/india/rent" },
      { label: "New launches", href: "/india/new-launches" },
      { label: "Commercial", href: "/india/commercial" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Explore hub", href: "/india/explore" },
      { label: "Neighbourhoods", href: "/india/explore/neighbourhoods" },
      { label: "Apartments directory", href: "/india/explore/condos" },
    ],
  },
  {
    heading: "Calculators",
    links: [
      { label: "All calculators", href: "/india/tools" },
      { label: "Eligibility", href: "/india/tools/eligibility-calculator" },
      { label: "Stamp duty", href: "/india/tools/stamp-duty-calculator" },
      { label: "TDSR", href: "/india/tools/tdsr-calculator" },
      { label: "EMI-to-income", href: "/india/tools/msr-calculator" },
      { label: "Affordability", href: "/india/tools/affordability-calculator" },
      { label: "Mortgage", href: "/india/tools/mortgage-calculator" },
      { label: "Progressive payments", href: "/india/tools/progressive-payments-calculator" },
    ],
  },
  {
    heading: "Account",
    links: [
      { label: "Favourites", href: "/favourites" },
      { label: "Search history", href: "/search-history" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: "Help", href: "/help" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Cookies", href: "/cookies" },
      { label: "Guides", href: "/guides" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">Sitemap</span>
        </nav>

        <h1 className="mt-6 text-[32px] font-bold text-[#0f172a]">Sitemap</h1>
        <p className="mt-2 max-w-[700px] text-[15px] text-[#64748B]">
          A quick index of the main Ziphomz sections and tools.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s) => (
            <section key={s.heading} className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm">
              <h2 className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                {s.heading}
              </h2>
              <ul className="mt-4 space-y-2">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[15px] font-semibold text-[#14205A] hover:text-[#1e5af0] hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}

