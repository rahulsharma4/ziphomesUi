import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Ziphomz support.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[980px] px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">Contact</span>
        </nav>

        <section className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-8 shadow-sm">
          <h1 className="text-[34px] font-bold tracking-tight text-[#0f172a]">Contact</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            For product questions, feedback, or support, reach out and we&apos;ll respond as soon as we can.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-6">
              <p className="text-[13px] font-bold uppercase tracking-wide text-[#64748B]">Email</p>
              <p className="mt-2 text-[15px] font-semibold text-[#0f172a]">support@ziphomz.com</p>
              <p className="mt-2 text-[13px] text-[#64748B]">Typically replies within 1–2 business days.</p>
            </div>
            <div className="rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-6">
              <p className="text-[13px] font-bold uppercase tracking-wide text-[#64748B]">Help center</p>
              <p className="mt-2 text-[15px] font-semibold text-[#0f172a]">Common questions &amp; guides</p>
              <Link href="/help" className="mt-3 inline-block text-[14px] font-bold text-[#1e5af0] hover:underline">
                Go to Help →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

