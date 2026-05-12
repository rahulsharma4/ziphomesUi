import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";

export const metadata = {
  title: "Guides",
  description: "Property guides and explainers by Ziphomz.",
};

const GUIDES = [
  { title: "Understanding stamp duty & registration", href: "/india/tools/stamp-duty-calculator" },
  { title: "What is TDSR and how it affects your loan?", href: "/india/tools/tdsr-calculator" },
  { title: "Mortgage basics: tenure, rate, downpayment", href: "/india/tools/mortgage-calculator" },
  { title: "Progressive payment scheme for new launches", href: "/india/tools/progressive-payments-calculator" },
];

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">Guides</span>
        </nav>

        <h1 className="mt-6 text-[32px] font-bold text-[#0f172a]">Guides</h1>
        <p className="mt-2 max-w-[720px] text-[15px] text-[#64748B]">
          Learn the basics before you shortlist — financing, duties, and planning tools.
        </p>

        <section className="mt-10 rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm">
          <h2 className="text-[18px] font-bold text-[#0f172a]">Popular guides</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {GUIDES.map((g) => (
              <li key={g.title} className="rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-5">
                <Link href={g.href} className="text-[15px] font-bold text-[#14205A] hover:text-[#1e5af0] hover:underline">
                  {g.title}
                </Link>
                <p className="mt-2 text-[13px] text-[#64748B]">Tools →</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <a id="resale-flat-prices" className="block scroll-mt-24" aria-hidden="true" />
            <a id="sales-gallery-reviews" className="block scroll-mt-24" aria-hidden="true" />
            <div className="rounded-xl border border-[#E8ECF2] bg-white p-5">
              <p className="text-[14px] font-bold text-[#0f172a]">Resale flat price trends</p>
              <p className="mt-2 text-[13px] text-[#64748B]">Placeholder section for price trends and explainers.</p>
            </div>
            <div className="rounded-xl border border-[#E8ECF2] bg-white p-5">
              <p className="text-[14px] font-bold text-[#0f172a]">Sales gallery reviews</p>
              <p className="mt-2 text-[13px] text-[#64748B]">Placeholder section for new launch sales office reviews.</p>
            </div>
            <div className="rounded-xl border border-[#E8ECF2] bg-white p-5">
              <p className="text-[14px] font-bold text-[#0f172a]">More on Indian property</p>
              <Link href="/india/news" className="mt-2 inline-block text-[13px] font-bold text-[#1e5af0] hover:underline">
                Read news →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

