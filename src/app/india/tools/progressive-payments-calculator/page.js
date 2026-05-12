import { HomeFooter, HomeHeader } from "@/features/home/components";
import ProgressiveTool from "@/features/calculators/components/ProgressiveTool";

export const metadata = {
  title: "Progressive payments calculator",
  description: "See illustrative construction-stage payments for private new launches on Ziphomz.",
};

export default function Page() {
  return (
    <>
      <HomeHeader />
      <ProgressiveTool />
      <HomeFooter />
    </>
  );
}
