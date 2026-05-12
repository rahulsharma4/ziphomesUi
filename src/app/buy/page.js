import { redirect } from "next/navigation";

/** Short SEO-friendly path → sale hub (`next.config` redirects are not supported with `output: "export"`). */
export default function BuyRedirectPage() {
  redirect("/india/sale");
}
