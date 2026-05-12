"use client";

import Link from "next/link";
import { useAuthModal } from "@/features/auth/AuthModalContext";
import { FOOTER_COLUMNS } from "@/features/home/data/homeData";
import ZiphomzLogo from "./ZiphomzLogo";

const FOOTER_LINKS = {
  "Flats / apartments": "/india/sale/flats-apartments",
  "Houses / villas": "/india/sale/independent-houses-villas",
  "Plots / land": "/india/sale/plots-land",
  "Builder floors": "/india/sale/builder-floors",
  "New launches": "/india/new-launches",
  "Commercial properties": "/india/commercial",
  "Freehold properties": "/india/sale?tenure=freehold",

  Flats: "/india/rent/flats",
  "Rooms / PG": "/india/rent/rooms-pg",
  Houses: "/india/rent/houses",
  "Commercial for rent": "/india/commercial#rent",

  "All new launches": "/india/new-launches",
  "Possession 2026": "/india/new-launches#possession-2026",
  "Possession 2027": "/india/new-launches#possession-2027",
  "Possession 2028": "/india/new-launches#possession-2028",
  "Premium launches": "/india/new-launches#premium",
  "Sales gallery reviews": "/guides#sales-gallery-reviews",

  Mumbai: "/india/explore/neighbourhoods",
  Delhi: "/india/explore/neighbourhoods",
  Bangalore: "/india/explore/neighbourhoods",
  Hyderabad: "/india/explore/neighbourhoods",
  Gurugram: "/india/explore/neighbourhoods",
  Chennai: "/india/explore/neighbourhoods",

  "Property value tool": "/india/sell/property-value",
  Mortgages: "/india/tools/mortgage-calculator",
  "Property news": "/india/news",
  Guides: "/guides",
  "Market guides": "/guides",
  "Neighbourhood directory": "/india/explore/neighbourhoods",
  "City guides": "/india/explore",

  // Ziphomz
  "About us": "/about",
  Careers: "/careers",
  Contact: "/contact",
  Advertise: "/india/sell/advertise",
  "Terms & Conditions": "/terms",
  "Privacy Policy": "/privacy",
  "Cookie policy": "/cookies",

  "Browse for sale": "/india/sale",
  "Browse for rent": "/india/rent",
  "Post a listing": "/dashboard/add-property",
  "Help centre": "/guides",
  "Sitemap": "/sitemap",
};

function footerHref(label) {
  return FOOTER_LINKS[label] ?? "/sitemap";
}

function IconFacebook() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconYouTube() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function IconX() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SOCIAL = [
  { label: "Facebook", Icon: IconFacebook },
  { label: "Instagram", Icon: IconInstagram },
  { label: "LinkedIn", Icon: IconLinkedIn },
  { label: "YouTube", Icon: IconYouTube },
  { label: "X", Icon: IconX },
];

const SOCIAL_LINKS = {
  Facebook: "https://www.facebook.com/",
  Instagram: "https://www.instagram.com/",
  LinkedIn: "https://www.linkedin.com/",
  YouTube: "https://www.youtube.com/",
  X: "https://x.com/",
};

export default function HomeFooter() {
  const { openAuth } = useAuthModal();

  return (
    <footer className="bg-[#010b2a] text-[#B8C5D6]">
      <div className="border-b border-white/10">
        <nav
          className="mx-auto max-w-[1200px] px-4 py-14 sm:px-5 lg:px-0"
          aria-label="Footer"
        >
          <div className="mb-14 grid gap-10 border-b border-white/10 pb-14 md:grid-cols-3">
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-white">About</h3>
              <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#B8C5D6]">
                Ziphomz helps buyers, renters, and owners discover properties across India with clear
                listings, neighbourhood context, and tools to plan your next move.
              </p>
            </div>
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-white">Contact</h3>
              <ul className="mt-4 space-y-3 text-[14px] text-[#B8C5D6]">
                <li>
                  <span className="font-semibold text-white/90">Support</span>
                  <br />
                  <a href="mailto:support@ziphomz.com" className="transition hover:text-white">
                    support@ziphomz.com
                  </a>
                </li>
                <li>
                  <span className="font-semibold text-white/90">Phone</span>
                  <br />
                  <span className="font-mono tracking-wide">1800-XXX-XXXX</span>
                </li>
                <li>
                  <Link href="/contact" className="font-semibold text-[#7EB8FF] transition hover:text-white">
                    Contact form →
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-white">Quick links</h3>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Browse for sale",
                  "Browse for rent",
                  "New launches",
                  "Post a listing",
                  "Help centre",
                  "Sitemap",
                ].map((label) => (
                  <li key={label}>
                    <Link
                      href={footerHref(label)}
                      className="text-[14px] text-[#B8C5D6] transition hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <Link
                        href={footerHref(l)}
                        className="text-[13px] font-normal leading-snug text-[#B8C5D6] transition hover:text-white"
                      >
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-5 lg:px-0">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            {SOCIAL.map(({ label, Icon }) => (
              <Link
                key={label}
                href={SOCIAL_LINKS[label] ?? "https://ziphomz.com"}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#B8C5D6] transition hover:border-white/40 hover:bg-white/5 hover:text-white"
              >
                <Icon />
              </Link>
            ))}
          </div>

          <div className="max-w-lg flex-1 text-center lg:text-left">
            <div className="mb-5 flex justify-center lg:justify-start">
              <ZiphomzLogo href="/" theme="light" />
            </div>
            <p className="text-[12px] leading-relaxed text-[#8B9BB0]">
              © {new Date().getFullYear()} Ziphomz India. All rights reserved. Ziphomz and the Ziphomz
              logo are trademarks of Ziphomz. Content on this preview site is for demonstration only.
            </p>
            <nav className="mt-3 text-[12px] text-[#8B9BB0]" aria-label="Legal and account">
              <button
                type="button"
                onClick={() => openAuth("login")}
                className="font-medium text-[#7EB8FF] hover:underline"
              >
                Log in
              </button>
              <span className="mx-2 text-white/30">|</span>
              <button
                type="button"
                onClick={() => openAuth("signup")}
                className="font-medium text-[#7EB8FF] hover:underline"
              >
                Sign up
              </button>
              <span className="mx-2 text-white/30">|</span>
              <Link href="/sitemap" className="font-medium text-[#7EB8FF] hover:underline">
                Sitemap
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
