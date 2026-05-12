import { HomeFooter, HomeHeader } from "@/features/home/components";
import SiteMenuClient from "@/features/home/components/SiteMenuClient";

export const metadata = {
  title: "Browse menu — Ziphomz",
  description:
    "Explore new launches, calculators, commercial property, news, and account shortcuts in one clear menu.",
};

export default function SiteMenuPage() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <HomeHeader />
      <SiteMenuClient />
      <HomeFooter />
    </div>
  );
}
