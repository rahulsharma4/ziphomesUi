import EditPropertyClient from "./EditPropertyClient";

export const metadata = {
  title: "Edit Property | Ziphomz",
  description: "Edit property (coming soon).",
};

export const revalidate = 0;

export default function EditPropertyPage() {
  return <EditPropertyClient />;
}

