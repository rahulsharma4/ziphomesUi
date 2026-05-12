import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import DashboardNavClient from "@/features/dashboard/components/DashboardNavClient";

export const metadata = {
  title: "Dashboard | Ziphomz",
  description: "Manage your profile, saved properties, and inquiries on Ziphomz.",
};

export default function DashboardLayout({ children }) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-[#F4F6F9] text-[#111827]">
        <header className="border-b border-[#E8ECF2] bg-white">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href="/" className="text-[18px] font-extrabold tracking-tight text-[#216BFF] hover:underline">
              Ziphomz
            </Link>
            <span className="text-[13px] font-semibold text-[#64748B]">Dashboard</span>
          </div>
        </header>

        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-8 lg:px-8 lg:py-8">
          <aside className="shrink-0 lg:w-[240px]">
            <nav
              className="rounded-2xl border border-[#E8ECF2] bg-white p-2 shadow-sm ring-1 ring-black/[0.04]"
              aria-label="Dashboard navigation"
            >
              <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#94A3B8]">
                Menu
              </p>
              <DashboardNavClient />
            </nav>
          </aside>

          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}
