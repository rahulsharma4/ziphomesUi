import { HomeFooter, HomeHeader } from "@/features/home/components";
import EligibilityTool from "@/features/calculators/components/EligibilityTool";

export const metadata = {
  title: "Eligibility calculator",
  description: "Check illustrative buying scenarios for your household profile on Ziphomz.",
};

export default function Page() {
  return (
    <>
      <HomeHeader />
      <EligibilityTool />
      <HomeFooter />
    </>
  );
}
