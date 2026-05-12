"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useAuthModal } from "@/features/auth/AuthModalContext";
import { getAllNavItems, SITE_NAV } from "@/features/home/data/siteNav";
import { propertyCtaPrimary } from "@/features/ui/propertyCtaStyles";
import { useAuth } from "@/context/AuthContext";
import { apiGet } from "@/lib/api";
import ZiphomzLogo from "./ZiphomzLogo";

function IconClose() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconChevron({ open }) {
  return (
    <svg
      className={`h-5 w-5 shrink-0 text-[#6B7280] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MobileDropdownSections({ dropdown, onNavigate }) {
  if (!dropdown) return null;

  switch (dropdown.type) {
    case "saleLinks":
      return (
        <div className="space-y-1 pb-2 pl-2 pr-2">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#5B8DEF]">
            {dropdown.eyebrow}
          </p>
          {dropdown.links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="block rounded-lg py-2.5 pl-1 text-[15px] text-[#374151] active:bg-[#F3F4F6]"
              onClick={onNavigate}
            >
              {l.label}
            </Link>
          ))}
          <div className="my-2 h-px bg-[#E8ECF2]" />
          <Link
            href={dropdown.footerLink.href}
            className="block rounded-lg py-2.5 pl-1 text-[15px] font-semibold text-[#1e5af0] active:bg-[#F0F7FF]"
            onClick={onNavigate}
          >
            {dropdown.footerLink.label}
          </Link>
        </div>
      );
    case "rentLinks":
      return (
        <div className="space-y-1 pb-2 pl-2 pr-2">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#5B8DEF]">
            {dropdown.eyebrow}
          </p>
          {dropdown.links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="block rounded-lg py-2.5 pl-1 text-[15px] font-medium text-[#374151] active:bg-[#F3F4F6]"
              onClick={onNavigate}
            >
              {l.label}
            </Link>
          ))}
          {dropdown.footerLink && (
            <>
              <div className="my-2 h-px bg-[#E8ECF2]" />
              <Link
                href={dropdown.footerLink.href}
                className="block rounded-lg py-2.5 pl-1 text-[15px] font-semibold text-[#1e5af0] active:bg-[#F0F7FF]"
                onClick={onNavigate}
              >
                {dropdown.footerLink.label}
              </Link>
            </>
          )}
          {dropdown.featured && (
            <div className="mt-3 border-t border-[#E8ECF2] pt-3">
              <Link
                href={dropdown.featured.href}
                className="block rounded-lg py-2 pl-1 active:bg-[#F3F4F6]"
                onClick={onNavigate}
              >
                <span className="text-[15px] font-bold text-[#14205A]">
                  {dropdown.featured.title}
                </span>
                <span className="ml-2 rounded-full bg-[#F472B6] px-2 py-0.5 text-[10px] font-bold text-white">
                  {dropdown.featured.badge}
                </span>
                <p className="mt-1 text-[13px] text-[#64748B]">{dropdown.featured.sub}</p>
              </Link>
            </div>
          )}
        </div>
      );
    case "sellMegaTwoCol":
      return (
        <div className="space-y-5 pb-2 pl-2 pr-2">
          {dropdown.columns.map((col) => (
            <div key={col.eyebrow}>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                {col.eyebrow}
              </p>
              <div className="space-y-1">
                {col.items.map((row) => (
                  <Link
                    key={row.title}
                    href={row.href}
                    className="block rounded-lg py-3 pl-1 active:bg-[#F3F4F6]"
                    onClick={onNavigate}
                  >
                    <p className="text-[15px] font-semibold text-[#14205A]">{row.title}</p>
                    <p className="mt-0.5 text-[13px] text-[#64748B]">{row.sub}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    case "promoCard":
      return (
        <div className="pb-2 pl-2 pr-2">
          <Link
            href={dropdown.href}
            className="block rounded-lg py-3 pl-1 active:bg-[#F3F4F6]"
            onClick={onNavigate}
          >
            <p className="text-[15px] font-bold text-[#14205A]">{dropdown.title}</p>
            <p className="mt-1 text-[13px] text-[#64748B]">{dropdown.sub}</p>
          </Link>
        </div>
      );
    case "exploreGrid":
      return (
        <div className="space-y-0.5 pb-2 pl-2 pr-2">
          {dropdown.items.map((row) => (
            <Link
              key={row.title}
              href={row.href}
              className="block rounded-lg py-3 pl-1 active:bg-[#F3F4F6]"
              onClick={onNavigate}
            >
              <p className="text-[15px] font-semibold text-[#14205A]">{row.title}</p>
              <p className="mt-0.5 text-[13px] text-[#64748B]">{row.sub}</p>
            </Link>
          ))}
        </div>
      );
    case "calculatorGrid":
      return (
        <div className="space-y-4 pb-2 pl-2 pr-2">
          {dropdown.columns.map((col, i) => (
            <div key={i}>
              <ul className="space-y-1">
                {col.map((row) => (
                  <li key={row.title}>
                    <Link
                      href={row.href}
                      className="block rounded-lg py-2.5 pl-1 active:bg-[#F3F4F6]"
                      onClick={onNavigate}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-semibold text-[#14205A]">
                          {row.title}
                        </span>
                        {row.badge && (
                          <span className="rounded bg-[#F472B6] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            {row.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[13px] text-[#64748B]">{row.sub}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {dropdown.footerLink ? (
            <>
              <div className="my-2 h-px bg-[#E8ECF2]" />
              <Link
                href={dropdown.footerLink.href}
                className="block rounded-lg py-2.5 pl-1 text-[15px] font-semibold text-[#1e5af0] active:bg-[#F0F7FF]"
                onClick={onNavigate}
              >
                {dropdown.footerLink.label}
              </Link>
            </>
          ) : null}
        </div>
      );
    case "commercialTwoCol":
      return (
        <div className="space-y-5 pb-2 pl-2 pr-2">
          {dropdown.columns.map((col) => (
            <div key={col.eyebrow}>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#5B8DEF]">
                {col.eyebrow}
              </p>
              <ul className="space-y-1">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="block rounded-lg py-2.5 pl-1 text-[15px] text-[#374151] active:bg-[#F3F4F6]"
                      onClick={onNavigate}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="my-2 h-px bg-[#E8ECF2]" />
              <Link
                href={col.footerLink.href}
                className="block py-2 pl-1 text-[15px] font-semibold text-[#1e5af0] active:bg-[#F0F7FF]"
                onClick={onNavigate}
              >
                {col.footerLink.label}
              </Link>
            </div>
          ))}
        </div>
      );
    case "newsCard":
      return (
        <div className="pb-2 pl-2 pr-2">
          <Link
            href={dropdown.href}
            className="block rounded-lg py-3 pl-1 active:bg-[#F3F4F6]"
            onClick={onNavigate}
          >
            <p className="text-[15px] font-bold text-[#14205A]">{dropdown.title}</p>
            <p className="mt-1 text-[13px] text-[#64748B]">{dropdown.sub}</p>
          </Link>
        </div>
      );
    default:
      return null;
  }
}

export default function MobileNavDrawer({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);
  const { openAuth } = useAuthModal();
  const { isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const navItems = getAllNavItems();
  const [role, setRole] = useState("");

  const isPrimaryLinkActive = (href) => {
    if (!href || href === "#") return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const toggle = useCallback((id) => {
    setExpanded((prev) => (prev === id ? null : id));
  }, []);

  const closeAll = useCallback(() => {
    setExpanded(null);
    onClose();
  }, [onClose]);

  const openLoginAndClose = useCallback(() => {
    openAuth("login");
    closeAll();
  }, [openAuth, closeAll]);

  const onLogoutAndClose = useCallback(() => {
    logout();
    closeAll();
    router.push("/login");
  }, [closeAll, logout, router]);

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

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") closeAll();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, closeAll]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        aria-label="Close menu"
        onClick={closeAll}
      />
      <div className="absolute inset-0 flex justify-end">
        <div
          className="flex h-full w-full max-w-full flex-col bg-white shadow-2xl sm:max-w-md md:max-w-lg"
          style={{
            paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
            paddingTop: "max(0.5rem, env(safe-area-inset-top))",
          }}
        >
          <div className="flex items-center justify-between border-b border-[#E8ECF2] px-4 py-3">
            <ZiphomzLogo href="/" onClick={closeAll} />
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full text-[#1a1a1a] transition hover:bg-[#F3F4F6]"
              onClick={closeAll}
              aria-label="Close menu"
            >
              <IconClose />
            </button>
          </div>

          <nav
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-6 pt-2"
            aria-label="Primary"
          >
            {navItems.map((item) =>
              item.dropdown ? (
                <div
                  key={item.id}
                  className="border-b border-[#EEF1F5] last:border-b-0"
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 py-4 pl-2 pr-2 text-left text-[16px] font-semibold text-[#1a1a1a] active:bg-[#F9FAFB]"
                    onClick={() => toggle(item.id)}
                    aria-expanded={expanded === item.id}
                  >
                    {item.label}
                    <IconChevron open={expanded === item.id} />
                  </button>
                  {expanded === item.id && (
                    <MobileDropdownSections
                      dropdown={item.dropdown}
                      onNavigate={closeAll}
                    />
                  )}
                </div>
              ) : (
                <Link
                  key={item.id}
                  href={item.href}
                  className={
                    isPrimaryLinkActive(item.href)
                      ? "block border-b border-[#EEF1F5] bg-[#eef6ff] py-4 pl-2 text-[16px] font-semibold text-[#1e5af0] active:bg-[#e0edff]"
                      : "block border-b border-[#EEF1F5] py-4 pl-2 text-[16px] font-semibold text-[#1a1a1a] active:bg-[#F9FAFB]"
                  }
                  onClick={closeAll}
                >
                  {item.label}
                </Link>
              ),
            )}

            <div className="mt-2 border-b border-[#EEF1F5] px-2 py-3">
              {role === "seller" ? (
                <Link
                  href="/dashboard/add-property"
                  className={`${propertyCtaPrimary} mb-4 w-full flex-none shadow-lg shadow-[#216BFF]/25`}
                  onClick={closeAll}
                >
                  Post Property
                </Link>
              ) : null}
              {isAuthenticated ? (
                <div className="mb-4 grid grid-cols-2 gap-2">
                  <Link
                    href="/dashboard/saved"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-3 text-[14px] font-extrabold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF] active:bg-[#F3F4F6]"
                    onClick={closeAll}
                  >
                    Saved
                  </Link>
                  <Link
                    href="/dashboard/my-inquiries"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-3 text-[14px] font-extrabold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF] active:bg-[#F3F4F6]"
                    onClick={closeAll}
                  >
                    My Inquiries
                  </Link>
                  <Link
                    href="/dashboard/notifications"
                    className="col-span-2 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-3 text-[14px] font-extrabold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF] active:bg-[#F3F4F6]"
                    onClick={closeAll}
                  >
                    Notifications
                  </Link>
                  <Link
                    href="/dashboard/profile"
                    className="col-span-2 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-3 text-[14px] font-extrabold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF] active:bg-[#F3F4F6]"
                    onClick={closeAll}
                  >
                    My Profile
                  </Link>
                </div>
              ) : null}
              <p className="mb-2 pl-1 text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                Shortcuts
              </p>
              {SITE_NAV.utilities.map((u) => (
                <Link
                  key={u.id}
                  href={u.href}
                  className="block rounded-lg py-3 pl-1 text-[15px] font-medium text-[#374151] transition active:bg-[#F3F4F6]"
                  onClick={closeAll}
                >
                  {u.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="border-t border-[#E8ECF2] bg-[#F7F9FC] px-4 py-4">
            {!isAuthenticated ? (
              <button
                type="button"
                onClick={openLoginAndClose}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl border-2 border-[#216BFF] bg-white text-[15px] font-bold text-[#216BFF] shadow-sm transition hover:bg-[#216BFF]/[0.06] active:bg-[#216BFF]/10"
              >
                Login / Sign Up
              </button>
            ) : (
              <button
                type="button"
                onClick={onLogoutAndClose}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[15px] font-extrabold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF] active:bg-[#F3F4F6]"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
