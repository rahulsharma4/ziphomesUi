import { HomeFooter, HomeHeader } from "@/features/home/components";
import MortgageTool from "@/features/calculators/components/MortgageTool";

export const metadata = {
  title: "Mortgage calculator India",
  description: "Calculate monthly mortgage repayments with price, tenure, interest, and downpayment.",
};

export default function Page() {
  return (
    <>
      <HomeHeader />
      <MortgageTool />
      <HomeFooter />
    </>
  );
}
