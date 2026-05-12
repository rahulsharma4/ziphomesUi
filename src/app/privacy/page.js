import Link from "next/link";
import { HomeFooter, HomeHeader } from "@/features/home/components";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Ziphomz.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[980px] px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">Privacy</span>
        </nav>

        <article className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-8 shadow-sm">
          <h1 className="text-[34px] font-bold tracking-tight text-[#0f172a]">Privacy Policy</h1>
          <p className="mt-3 text-[14px] text-[#64748B]">Last updated: Apr 14, 2026</p>

          <div className="prose prose-slate mt-8 max-w-none">
            <p>
              This is a placeholder privacy policy page for the Ziphomz UI. Replace with your legal text before production.
            </p>
            <h2>What we collect</h2>
            <ul>
              <li>Account information if you sign up</li>
              <li>Usage and device signals to improve the product</li>
              <li>Saved searches and favourites (if enabled)</li>
            </ul>
            <h2>How we use data</h2>
            <ul>
              <li>Provide the service and customer support</li>
              <li>Improve relevance of content and recommendations</li>
              <li>Security and fraud prevention</li>
            </ul>
            <h2>Contact</h2>
            <p>
              Questions? Contact us at <strong>support@ziphomz.com</strong>.
            </p>
          </div>
        </article>
      </main>
      <HomeFooter />
    </div>
  );
}

