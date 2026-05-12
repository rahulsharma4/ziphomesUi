import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";

export const metadata = {
  title: "Careers",
  description: "Join the team building Ziphomz.",
};

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[980px] px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">Careers</span>
        </nav>

        <section className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-8 shadow-sm">
          <h1 className="text-[34px] font-bold tracking-tight text-[#0f172a]">Careers</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            We&apos;re building a fast, helpful property experience. If you care about craft, clarity, and speed, we&apos;d love to
            hear from you.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { role: "Frontend Engineer", level: "Mid / Senior" },
              { role: "Product Designer", level: "Senior" },
              { role: "Content Editor (Property)", level: "Mid" },
              { role: "Growth Marketer", level: "Mid" },
            ].map((j) => (
              <div key={j.role} className="rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-5">
                <p className="text-[15px] font-bold text-[#0f172a]">{j.role}</p>
                <p className="mt-1 text-[13px] text-[#64748B]">{j.level}</p>
                <Link href="/contact" className="mt-3 inline-block text-[13px] font-bold text-[#1e5af0] hover:underline">
                  Apply →
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

