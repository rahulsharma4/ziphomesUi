import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";

export const metadata = {
  title: "About Ziphomz",
  description: "Learn about Ziphomz and our mission to simplify property decisions.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[980px] px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">About</span>
        </nav>

        <section className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-8 shadow-sm">
          <h1 className="text-[34px] font-bold tracking-tight text-[#0f172a]">About Ziphomz</h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">
            Ziphomz is a modern India property experience built for clarity. We help buyers, renters, owners, and agents find
            reliable information, compare options, and make confident decisions.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { k: "Search", v: "Browse sale, rent, and new launches." },
              { k: "Explore", v: "Cities, localities, and project insights." },
              { k: "Tools", v: "Stamp duty, affordability, and mortgage calculators." },
            ].map((x) => (
              <div key={x.k} className="rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-5">
                <p className="text-[13px] font-bold uppercase tracking-wide text-[#64748B]">{x.k}</p>
                <p className="mt-2 text-[14px] text-[#475569]">{x.v}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

