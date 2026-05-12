import { redirect } from "next/navigation";

/** Short SEO-friendly path → rent hub (`next.config` redirects are not supported with `output: "export"`). */
export default function RentRedirectPage() {
  redirect("/india/rent");
}
