import { Figtree } from "next/font/google";
import { AppProviders } from "./providers";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ziphomz.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ziphomz | India property search",
    template: "%s | Ziphomz",
  },
  description:
    "Find homes for sale and rent in India — search, shortlist, and compare with Ziphomz.",
  applicationName: "Ziphomz",
  manifest: "/site.webmanifest",
  icons: {
    apple: "/apple-touch-icon.svg",
  },
  appleWebApp: {
    capable: true,
    title: "Ziphomz",
    statusBarStyle: "default",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Ziphomz",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2563eb",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${figtree.variable} h-full antialiased`}>
      <body
        className={`${figtree.className} min-h-full flex flex-col bg-white text-[15px] font-normal leading-relaxed text-[#1f2937] antialiased`}
      >
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
