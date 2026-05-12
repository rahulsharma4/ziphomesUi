import { HomeFooter, HomeHeader } from "@/features/home/components";
import AffordabilityTool from "@/features/calculators/components/AffordabilityTool";

export const metadata = {
  title: "Affordability calculator",
  description: "Estimate max loan and funding mix for your next Indian home on Ziphomz.",
};

export default function Page() {
  return (
    <>
      <HomeHeader />
      <AffordabilityTool />
      <HomeFooter />
    </>
  );
}
