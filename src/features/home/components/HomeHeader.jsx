"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { useAuthModal } from "@/features/auth/AuthModalContext";
import { SITE_NAV } from "@/features/home/data/siteNav";
import { propertyCtaPrimarySm } from "@/features/ui/propertyCtaStyles";
import { useAuth } from "@/context/AuthContext";
import { apiGet } from "@/lib/api";
import MobileNavDrawer from "./MobileNavDrawer";
import ZiphomzLogo from "./ZiphomzLogo";

/** Primary link / accent (nav hovers, focus) */
const BRAND = "#1e5af0";
const PANEL =
  "rounded-xl border border-slate-200/90 bg-white shadow-[0_14px_44px_rgba(15,23,42,0.16),0_4px_14px_rgba(15,23,42,0.09)] ring-1 ring-slate-900/[0.05]";

function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NavGlyph({ name, className = "h-5 w-5 shrink-0 text-[#64748B]" }) {
  const stroke = "currentColor";
  const sw = 1.5;
  switch (name) {
    case "tag":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 10V6a2 2 0 012-2h4l10 10-6 6L4 10z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx="7.5" cy="7.5" r="1" fill={stroke} />
        </svg>
      );
    case "sofa":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 12V9a2 2 0 012-2h10a2 2 0 012 2v3M3 14v3h18v-3a2 2 0 00-2-2H5a2 2 0 00-2 2zM7 19v2M17 19v2"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "person":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="8" r="3" stroke={stroke} strokeWidth={sw} />
          <path
            d="M5 20v-1a5 5 0 015-5h4a5 5 0 015 5v1"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
        </svg>
      );
    case "mapPin":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 21s7-4.35 7-11a7 7 0 10-14 0c0 6.65 7 11 7 11z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10" r="2" stroke={stroke} strokeWidth={sw} />
        </svg>
      );
    case "building":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 21V8l6-4 6 4v13M4 21h16M9 21v-4h2v4M13 21v-4h2v4M9 12h2M9 15h2M13 12h2M13 15h2"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "crane":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 21V10l4-2 4 2v11M4 21h16M8 10v11M12 8v4M16 6l2 2v13M14 6h6M17 6v3"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "condo":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 21V6l8-3 8 3v15M4 21h16M9 21V10h6v11M9 14h2M13 14h2M9 17h2M13 17h2"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "mapRoute":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 21s-4-3.2-4-8a4 4 0 118 0c0 4.8-4 8-4 8z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M4 8l3 2 4-3 4 3 5-4"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "train":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 11V8a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-1M8 21h8M9 17h6M8 7h8M8 11h8"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "newspaper":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6 4h11a2 2 0 012 2v14H6a2 2 0 01-2-2V6a2 2 0 012-2zM8 8h8M8 12h8M8 16h5"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "calc":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect
            x="5"
            y="3"
            width="14"
            height="18"
            rx="2"
            stroke={stroke}
            strokeWidth={sw}
          />
          <path
            d="M9 7h6M9 11h2M13 11h2M9 15h2M13 15h2M9 19h6"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return <span className={className} />;
  }
}

function DropdownPanel({ children, className }) {
  return <div className={cn(PANEL, className)}>{children}</div>;
}

function Eyebrow({ children }) {
  return (
    <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5B8DEF]">
      {children}
    </p>
  );
}

function renderDropdown(dropdown) {
  if (!dropdown) return null;
  switch (dropdown.type) {
    case "saleLinks":
      return (
        <DropdownPanel className="min-w-[268px] max-w-[min(100vw-2rem,328px)] px-3.5 py-3.5">
          <Eyebrow>{dropdown.eyebrow}</Eyebrow>
          <ul className="px-0">
            {dropdown.links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="block rounded-lg px-2.5 py-2.5 text-[15px] font-medium leading-snug text-[#1e293b] transition hover:bg-[#F1F5F9] hover:text-[#1e5af0]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="my-2.5 h-px bg-[#E2E8F0]" />
          <div className="px-0">
            <Link
              href={dropdown.footerLink.href}
              className="block rounded-lg px-2.5 py-2.5 text-[15px] font-semibold text-[#1e5af0] transition hover:bg-[#EFF6FF]"
            >
              {dropdown.footerLink.label}
            </Link>
          </div>
        </DropdownPanel>
      );
    case "rentLinks":
      return (
        <DropdownPanel className="min-w-[288px] max-w-[min(100vw-2rem,348px)] px-3.5 py-3.5">
          <Eyebrow>{dropdown.eyebrow}</Eyebrow>
          <ul className="px-0">
            {dropdown.links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="block rounded-lg px-2.5 py-2.5 text-[15px] font-medium leading-snug text-[#1e293b] transition hover:bg-[#F1F5F9] hover:text-[#1e5af0]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {dropdown.footerLink && (
            <>
              <div className="my-2.5 h-px bg-[#E2E8F0]" />
              <Link
                href={dropdown.footerLink.href}
                className="block rounded-lg px-2.5 py-2.5 text-[15px] font-semibold text-[#1e5af0] transition hover:bg-[#EFF6FF]"
              >
                {dropdown.footerLink.label}
              </Link>
            </>
          )}
          {dropdown.featured && (
            <div className="mt-3 border-t border-[#E2E8F0] px-0 pt-3">
              <Link
                href={dropdown.featured.href}
                className="flex gap-3 rounded-lg p-2 transition hover:bg-[#F8FAFC]"
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-[2px]"
                  style={{
                    background:
                      "conic-gradient(from 90deg,#ec4899,#f97316,#eab308,#22c55e,#3b82f6,#a855f7,#ec4899)",
                  }}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                    <NavGlyph name="mapPin" className="h-5 w-5 text-[#64748B]" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[14px] font-bold text-[#14205A]">
                      {dropdown.featured.title}
                    </span>
                    <span className="rounded-full bg-[#F472B6] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      {dropdown.featured.badge}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] leading-snug text-[#64748B]">
                    {dropdown.featured.sub}
                  </p>
                </div>
              </Link>
            </div>
          )}
        </DropdownPanel>
      );
    case "sellMegaTwoCol":
      return (
        <div
          className={cn(
            "min-w-[min(100vw-2rem,560px)] max-w-[min(100vw-2rem,640px)] rounded-xl border border-[#E5E7EB] bg-white px-6 py-7 sm:px-8",
            "shadow-[0_4px_20px_rgba(0,0,0,0.1)]",
          )}
        >
          <div className="flex flex-col gap-8 sm:flex-row sm:items-stretch sm:gap-0">
            {dropdown.columns.map((col, colIdx) => (
              <Fragment key={col.eyebrow}>
                {colIdx > 0 ? (
                  <div
                    className="hidden w-px shrink-0 bg-[#E5E7EB] sm:mx-8 sm:block"
                    aria-hidden
                  />
                ) : null}
                <div className="min-w-0 flex-1">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                    {col.eyebrow}
                  </p>
                  <ul className="space-y-0.5">
                    {col.items.map((row) => (
                      <li key={row.title}>
                        <Link
                          href={row.href}
                          className="flex gap-3 rounded-lg px-1 py-2.5 transition hover:bg-[#F9FAFB] sm:px-2 sm:py-3"
                        >
                          <NavGlyph name={row.icon} className="mt-0.5 h-5 w-5 shrink-0 text-[#64748B]" />
                          <div className="min-w-0">
                            <p className="text-[14px] font-bold leading-snug text-[#111827]">{row.title}</p>
                            <p className="mt-0.5 text-[12px] leading-snug text-[#6B7280]">{row.sub}</p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      );
    case "promoCard":
      return (
        <DropdownPanel className="min-w-[300px] max-w-[min(100vw-2rem,380px)] px-4 py-3">
          <Link
            href={dropdown.href}
            className="flex gap-3 rounded-lg p-1 transition hover:bg-[#F8FAFC]"
          >
            <NavGlyph name={dropdown.icon} className="mt-1 h-6 w-6 shrink-0 text-[#64748B]" />
            <div>
              <p className="text-[15px] font-bold leading-snug text-[#14205A]">
                {dropdown.title}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-[#64748B]">{dropdown.sub}</p>
            </div>
          </Link>
        </DropdownPanel>
      );
    case "exploreGrid":
      return (
        <DropdownPanel className="min-w-[340px] max-w-[min(100vw-2rem,420px)] px-2 py-3">
          <ul className="space-y-0.5">
            {dropdown.items.map((row) => (
              <li key={row.title}>
                <Link
                  href={row.href}
                  className="flex gap-3 rounded-lg px-2 py-2.5 transition hover:bg-[#F8FAFC]"
                >
                  <NavGlyph name={row.icon} className="mt-0.5 h-5 w-5 shrink-0 text-[#64748B]" />
                  <div>
                    <p className="text-[14px] font-bold text-[#14205A]">{row.title}</p>
                    <p className="mt-0.5 text-[12px] leading-snug text-[#64748B]">{row.sub}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </DropdownPanel>
      );
    case "calculatorGrid":
      return (
        <DropdownPanel className="min-w-[480px] max-w-[min(100vw-2rem,560px)] px-4 py-4">
          <div className="grid grid-cols-2 gap-x-10 gap-y-1">
            {dropdown.columns.map((col, i) => (
              <ul key={i} className="space-y-1">
                {col.map((row) => (
                  <li key={row.title}>
                    <Link
                      href={row.href}
                      className="flex gap-3 rounded-lg p-2 transition hover:bg-[#F8FAFC]"
                    >
                      <NavGlyph name="calc" className="mt-0.5 h-5 w-5 shrink-0 text-[#64748B]" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[14px] font-bold text-[#14205A]">
                            {row.title}
                          </span>
                          {row.badge && (
                            <span className="rounded bg-[#F472B6] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                              {row.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[12px] leading-snug text-[#64748B]">
                          {row.sub}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          {dropdown.footerLink ? (
            <>
              <div className="my-3 h-px bg-[#E8ECF2]" />
              <Link
                href={dropdown.footerLink.href}
                className="block rounded-lg py-2 text-center text-[14px] font-semibold text-[#1e5af0] transition hover:bg-[#EFF6FF]"
              >
                {dropdown.footerLink.label}
              </Link>
            </>
          ) : null}
        </DropdownPanel>
      );
    case "commercialTwoCol":
      return (
        <DropdownPanel className="min-w-[440px] max-w-[min(100vw-2rem,520px)] px-5 py-4">
          <div className="grid grid-cols-2 gap-8">
            {dropdown.columns.map((col) => (
              <div key={col.eyebrow}>
                <Eyebrow>{col.eyebrow}</Eyebrow>
                <ul className="space-y-0.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="block rounded-md py-2 text-[14px] text-[#334155] transition hover:text-[#1e5af0]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="my-3 h-px bg-[#E8ECF2]" />
                <Link
                  href={col.footerLink.href}
                  className="text-[14px] font-semibold text-[#1e5af0] transition hover:underline"
                >
                  {col.footerLink.label}
                </Link>
              </div>
            ))}
          </div>
        </DropdownPanel>
      );
    case "newsCard":
      return (
        <DropdownPanel className="min-w-[280px] max-w-[min(100vw-2rem,340px)] px-4 py-3">
          <Link
            href={dropdown.href}
            className="flex gap-3 rounded-lg p-1 transition hover:bg-[#F8FAFC]"
          >
            <NavGlyph name={dropdown.icon} className="mt-0.5 h-6 w-6 shrink-0 text-[#64748B]" />
            <div>
              <p className="text-[15px] font-bold text-[#14205A]">{dropdown.title}</p>
              <p className="mt-1 text-[12px] text-[#64748B]">{dropdown.sub}</p>
            </div>
          </Link>
        </DropdownPanel>
      );
    default:
      return null;
  }
}

function NavTrigger({ item, buyActive, menuOpen, onMenuToggle, pathname }) {
  const { label, href, dropdown } = item;
  const activeBuy = item.id === "buy" && buyActive;
  const rentActive = pathname?.startsWith("/india/rent");
  const activeRent = item.id === "rent" && rentActive;
  const onFindAgentPage = pathname?.startsWith("/find-agent");
  const activeFindAgentNav =
    (item.id === "agentTools" || item.id === "findAgent") && onFindAgentPage;
  const activeNewLaunches = item.id === "newLaunches" && pathname?.startsWith("/india/new-launches");
  const activeExplore = item.id === "explore" && pathname?.startsWith("/india/explore");
  const activeNews = item.id === "news" && pathname?.startsWith("/india/news");
  const activeCommercial = item.id === "commercial" && pathname?.startsWith("/india/commercial");
  const activeCalculators = item.id === "calculators" && pathname?.startsWith("/india/tools");

  /** Outer: vertical centering only — inner span carries hover styles (same height all items). */
  const outer = cn(
    "flex h-14 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap px-0",
  );

  const innerClass = cn(
    "box-border inline-flex h-9 min-h-[36px] max-h-[36px] items-center gap-0.5 rounded-md px-2 text-[14px] font-semibold leading-none text-[#212121] transition-colors",
    "hover:bg-[#eef6ff] hover:text-[#1e5af0]",
    (activeBuy ||
      activeRent ||
      activeFindAgentNav ||
      activeNewLaunches ||
      activeExplore ||
      activeNews ||
      activeCommercial ||
      activeCalculators) &&
      "bg-[#eef6ff] text-[#1e5af0]",
  );

  if (!dropdown) {
    return (
      <Link href={href} className={outer}>
        <span className={innerClass}>{label}</span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={cn(outer, "border-0 bg-transparent p-0 font-inherit")}
      aria-haspopup="true"
      aria-expanded={menuOpen}
      onClick={(e) => {
        e.stopPropagation();
        onMenuToggle?.();
      }}
    >
      <span className={innerClass}>{label}</span>
    </button>
  );
}

function NavItemWithDropdown({ item, buyActive, isOpen, onToggle, pathname }) {
  return (
    <div
      className={`relative inline-flex h-full shrink-0 items-center ${isOpen ? "z-[200]" : ""}`}
    >
      <NavTrigger
        item={item}
        buyActive={buyActive}
        menuOpen={isOpen}
        onMenuToggle={onToggle}
        pathname={pathname}
      />
      {isOpen && (
        <div
          className="absolute left-0 top-full z-[200] mt-0 pt-0.5"
          role="navigation"
          aria-label={`${item.label} menu`}
        >
          {renderDropdown(item.dropdown)}
        </div>
      )}
    </div>
  );
}

export default function HomeHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");
  const navRef = useRef(null);
  const { openAuth } = useAuthModal();
  const { isAuthenticated, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const buyActive = pathname.startsWith("/india/sale");

  useEffect(() => {
    setOpenDropdownId(null);
  }, [pathname]);

  useEffect(() => {
    setIsLoggedIn(!!isAuthenticated);
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) {
      setRole("");
      return;
    }
    let cancelled = false;
    const controller = new AbortController();
    apiGet("/api/profile", { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        const r = String(data?.user?.role ?? "").trim().toLowerCase();
        setRole(r);
      })
      .catch(() => {
        if (cancelled) return;
        setRole("");
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [isAuthenticated]);

  const onLogout = () => {
    logout();
    setIsLoggedIn(false);
    setRole("");
    router.push("/login");
  };

  useEffect(() => {
    if (!openDropdownId) return undefined;
    const onDoc = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdownId(null);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpenDropdownId(null);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [openDropdownId]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const closeMobileWhenDesktop = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", closeMobileWhenDesktop);
    return () => mq.removeEventListener("change", closeMobileWhenDesktop);
  }, []);

  return (
    <>
      <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <header className="sticky top-0 z-50 w-full border-b border-[#ECEFF3] bg-white">
        <div className="flex h-14 w-full items-stretch justify-between gap-2 px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex min-h-0 min-w-0 flex-1 items-center gap-1.5 sm:gap-2 lg:gap-2.5">
            <ZiphomzLogo href="/" compact />

            <nav
              ref={navRef}
              className="hidden min-h-0 min-w-0 flex-1 items-center overflow-visible lg:flex lg:pl-0.5"
              aria-label="Main"
            >
              <div className="flex min-h-0 min-w-0 flex-1 flex-nowrap items-center gap-x-1 overflow-visible sm:gap-x-1.5 lg:gap-x-2">
                {SITE_NAV.primary.map((item) =>
                  item.dropdown ? (
                    <NavItemWithDropdown
                      key={item.id}
                      item={item}
                      buyActive={buyActive}
                      isOpen={openDropdownId === item.id}
                      pathname={pathname}
                      onToggle={() =>
                        setOpenDropdownId((prev) =>
                          prev === item.id ? null : item.id,
                        )
                      }
                    />
                  ) : (
                    <div key={item.id} className="relative flex h-full shrink-0 items-center">
                      <NavTrigger item={item} buyActive={buyActive} pathname={pathname} />
                    </div>
                  ),
                )}

                <div
                  className="mx-1 hidden h-3.5 w-px shrink-0 self-center bg-[#D1D5DB] lg:mx-1.5 lg:block"
                  aria-hidden
                />

                <div className="relative flex h-full shrink-0 items-center">
                  <Link
                    href="/menu"
                    className="flex h-14 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap px-0"
                  >
                    <span
                      className={cn(
                        "box-border inline-flex h-9 min-h-[36px] max-h-[36px] items-center gap-0.5 rounded-md px-2 text-[14px] font-semibold leading-none text-[#212121] transition-colors",
                        "hover:bg-[#eef6ff] hover:text-[#1e5af0]",
                        pathname.startsWith("/menu") && "bg-[#eef6ff] text-[#1e5af0]",
                      )}
                    >
                      More
                    </span>
                  </Link>
                </div>
              </div>
            </nav>
          </div>

          <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5 xl:gap-3">
            <div className="hidden min-w-0 items-center gap-1 border-r border-[#E8ECF2] pr-2.5 text-[13px] font-semibold text-[#212121] 2xl:flex 2xl:gap-1.5 2xl:pr-3 2xl:text-[14px]">
              {SITE_NAV.utilities.map((u) => (
                <Link
                  key={u.id}
                  href={u.href}
                  className="rounded-lg px-2 py-1.5 text-[13px] text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#216BFF] xl:px-2.5 xl:text-[14px]"
                  title={u.label}
                >
                  <span className="line-clamp-1 sm:line-clamp-none">{u.label}</span>
                </Link>
              ))}
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              {isLoggedIn ? (
                <Link
                  href="/dashboard"
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center justify-center rounded-xl border bg-white px-3.5 text-[13px] font-bold shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#216BFF]/30",
                    pathname.startsWith("/dashboard")
                      ? "border-[#216BFF]/45 bg-[#EFF6FF] text-[#216BFF]"
                      : "border-[#E2E8F0] text-[#334155] hover:border-[#216BFF]/35 hover:text-[#216BFF]",
                  )}
                >
                  Dashboard
                </Link>
              ) : null}
              {role === "seller" ? (
                <Link href="/dashboard/add-property" className={propertyCtaPrimarySm}>
                  Post Property
                </Link>
              ) : null}
              {!isLoggedIn ? (
                <button
                  type="button"
                  onClick={() => openAuth("login")}
                  className="inline-flex h-9 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-[13px] font-bold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#216BFF]/30"
                >
                  Login / Sign Up
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex h-9 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-[13px] font-bold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#216BFF]/30"
                >
                  Logout
                </button>
              )}
            </div>
            <button
              type="button"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#1a1a1a] transition-colors hover:bg-[#F3F4F6] hover:text-[#1e5af0] lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
