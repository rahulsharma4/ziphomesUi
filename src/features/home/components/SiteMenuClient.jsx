"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAuthModal } from "@/features/auth/AuthModalContext";
import {
  filterDashboardSidebarItems,
  normalizeDashboardRole,
} from "@/features/dashboard/dashboardNavItems";
import { useAuth } from "@/context/AuthContext";
import { apiGet } from "@/lib/api";
import { getSiteMenuSections, SITE_NAV } from "@/features/home/data/siteNav";

function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

export default function SiteMenuClient() {
  const { openAuth } = useAuthModal();
  const { isAuthenticated } = useAuth();
  const [role, setRole] = useState("");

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
        setRole(normalizeDashboardRole(data?.user?.role));
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setRole("");
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [isAuthenticated]);

  const accountLinks = useMemo(() => filterDashboardSidebarItems(role), [role]);

  const hubSections = useMemo(() => getSiteMenuSections(), []);

  return (
    <main className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="max-w-2xl">
        <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#216BFF]">Site menu</p>
        <h1 className="mt-2 text-[30px] font-bold tracking-tight text-[#0f294a] sm:text-[36px]">
          Browse every section
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
          Open calculators, explore hubs, commercial listings, and news — same destinations as before, with room to
          read labels clearly.
        </p>
      </div>

      <div className="mt-12 space-y-14">
        {hubSections.map((section) => (
          <section key={section.id} aria-labelledby={`hub-${section.id}`}>
            <h2 id={`hub-${section.id}`} className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
              {section.title}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {section.links.map((row) => (
                <Link
                  key={`${section.id}-${row.href}-${row.label}`}
                  href={row.href}
                  className={cn(
                    "flex min-h-[88px] flex-col justify-center rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 shadow-sm transition",
                    "hover:border-[#216BFF]/40 hover:shadow-md hover:text-[#216BFF]",
                  )}
                >
                  <span className="text-[15px] font-bold leading-snug text-[#111827]">{row.label}</span>
                  {row.meta ? (
                    <span className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#64748B]">{row.meta}</span>
                  ) : null}
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section aria-labelledby="hub-utilities">
          <h2 id="hub-utilities" className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
            Saved &amp; history
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {SITE_NAV.utilities.map((u) => (
              <Link
                key={u.id}
                href={u.href}
                className="flex min-h-[72px] flex-col justify-center rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-[15px] font-bold text-[#111827] shadow-sm transition hover:border-[#216BFF]/40 hover:text-[#216BFF]"
              >
                {u.label}
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="hub-account" className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
          <h2 id="hub-account" className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
            Your account
          </h2>
          {!isAuthenticated ? (
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[15px] leading-relaxed text-[#475569]">
                Sign in to manage saved listings, inquiries, and alerts.
              </p>
              <button
                type="button"
                onClick={() => openAuth("login")}
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-[#216BFF] px-6 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#1857d9]"
              >
                Login / Sign up
              </button>
            </div>
          ) : (
            <>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[#216BFF] px-5 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#1857d9]"
                >
                  Open dashboard home
                </Link>
                <Link
                  href="/dashboard/profile"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white px-5 text-[14px] font-bold text-[#334155] transition hover:border-[#216BFF]/35 hover:text-[#216BFF]"
                >
                  Profile
                </Link>
              </div>
              <p className="mt-4 text-[14px] text-[#64748B]">
                Jump to any screen below — the same menu as your dashboard sidebar.
              </p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {accountLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-xl border border-transparent bg-white px-4 py-3 text-[14px] font-semibold text-[#374151] shadow-sm transition hover:border-[#216BFF]/30 hover:text-[#216BFF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
