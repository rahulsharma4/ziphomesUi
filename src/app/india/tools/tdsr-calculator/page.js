import { HomeFooter, HomeHeader } from "@/features/home/components";
import TdsrTool from "@/features/calculators/components/TdsrTool";

export const metadata = {
  title: "TDSR calculator",
  description: "Estimate your Total Debt Servicing Ratio headroom for an Indian property loan.",
};

export default function Page() {
  return (
    <>
      <HomeHeader />
      <TdsrTool />
      <HomeFooter />
    </>
  );
}
