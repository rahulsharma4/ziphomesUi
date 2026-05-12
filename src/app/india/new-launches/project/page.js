import { HomeFooter, HomeHeader } from "@/features/home/components";
import NewLaunchProjectClient from "./NewLaunchProjectClient";

export const metadata = {
  title: "New launch project",
};

export default function NewLaunchProjectPage() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <HomeHeader />
      <NewLaunchProjectClient />
      <HomeFooter />
    </div>
  );
}

