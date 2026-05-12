import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for Ziphomz.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[980px] px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">Terms</span>
        </nav>

        <article className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-8 shadow-sm">
          <h1 className="text-[34px] font-bold tracking-tight text-[#0f172a]">Terms &amp; Conditions</h1>
          <p className="mt-3 text-[14px] text-[#64748B]">Last updated: Apr 14, 2026</p>

          <div className="prose prose-slate mt-8 max-w-none">
            <p>
              This is a placeholder terms page for the Ziphomz UI. Replace with your actual terms before production use.
            </p>
            <h2>Using the service</h2>
            <ul>
              <li>Information is provided for convenience and does not constitute professional advice.</li>
              <li>Listings and prices are illustrative and may change without notice.</li>
            </ul>
            <h2>Accounts</h2>
            <ul>
              <li>You are responsible for keeping your account secure.</li>
              <li>We may suspend accounts that violate policies.</li>
            </ul>
            <h2>Contact</h2>
            <p>
              Need help? Visit <a href="/help">Help</a>.
            </p>
          </div>
        </article>
      </main>
      <HomeFooter />
    </div>
  );
}

