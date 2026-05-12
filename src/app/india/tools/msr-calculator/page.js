import { HomeFooter, HomeHeader } from "@/features/home/components";
import MsrTool from "@/features/calculators/components/MsrTool";

export const metadata = {
  title: "EMI-to-income calculator",
  description: "Illustrative home loan EMI-to-income check for planning on Ziphomz — not a bank offer.",
};

export default function Page() {
  return (
    <>
      <HomeHeader />
      <MsrTool />
      <HomeFooter />
    </>
  );
}
