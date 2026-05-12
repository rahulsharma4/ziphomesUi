import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";

export const metadata = {
  title: "Help",
  description: "Help center for Ziphomz.",
};

const FAQ = [
  {
    q: "How do I search for properties?",
    a: "Use the homepage search bar or start from Buy / Rent. You can also explore cities, localities, and project pages.",
  },
  {
    q: "Are calculator results official?",
    a: "No — they are indicative planning tools. Always confirm with your bank, builder, and local registration rules before making decisions.",
  },
  {
    q: "How do I list my property as an owner?",
    a: "Go to Sell → Owner listings to start a listing flow (placeholder).",
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[980px] px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">Help</span>
        </nav>

        <section className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-8 shadow-sm">
          <h1 className="text-[34px] font-bold tracking-tight text-[#0f172a]">Help</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            Quick answers and helpful links for using Ziphomz.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { label: "Browse properties for sale", href: "/india/sale" },
              { label: "Browse properties for rent", href: "/india/rent" },
              { label: "Explore neighbourhoods", href: "/india/explore/neighbourhoods" },
              { label: "Open calculators", href: "/india/tools" },
            ].map((x) => (
              <Link
                key={x.href}
                href={x.href}
                className="rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-5 text-[14px] font-semibold text-[#0f172a] hover:bg-white"
              >
                {x.label} →
              </Link>
            ))}
          </div>

          <h2 className="mt-10 text-[20px] font-bold text-[#0f172a]">FAQs</h2>
          <ul className="mt-4 divide-y divide-[#E8ECF2] rounded-xl border border-[#E8ECF2] bg-white">
            {FAQ.map((f) => (
              <li key={f.q} className="px-5 py-4">
                <p className="text-[15px] font-semibold text-[#0f172a]">{f.q}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">{f.a}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

