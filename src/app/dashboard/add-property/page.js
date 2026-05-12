import { propertyCtaPrimary } from "@/features/ui/propertyCtaStyles";
import AddPropertyClient from "./AddPropertyClient";

export const metadata = {
  title: "Add Property | Ziphomz",
  description: "List a property for sale or rent on Ziphomz.",
};

export default function AddPropertyPage() {
  return <AddPropertyClient propertyCtaPrimary={propertyCtaPrimary} />;
}
