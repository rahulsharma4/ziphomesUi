import { HomeFooter, HomeHeader } from "@/features/home/components";
import StampDutyTool from "@/features/calculators/components/StampDutyTool";

export const metadata = {
  title: "Stamp duty & registration (illustrative)",
  description: "Illustrative stamp duty and registration estimate for Indian property (static UI; confirm with authority).",
};

export default function Page() {
  return (
    <>
      <HomeHeader />
      <StampDutyTool />
      <HomeFooter />
    </>
  );
}
