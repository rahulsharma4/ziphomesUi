"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { apiGet } from "@/lib/api";
import {
  filterDashboardSidebarItems,
  normalizeDashboardRole,
} from "@/features/dashboard/dashboardNavItems";

export default function DashboardNavClient() {
  const pathname = usePathname();
  const [role, setRole] = useState("");

  useEffect(() => {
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
  }, []);

  const nav = useMemo(() => filterDashboardSidebarItems(role), [role]);

  return (
    <ul className="space-y-1">
      {nav.map((item) => {
        const active = pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={
                active
                  ? "block rounded-xl bg-[#EFF6FF] px-3 py-2.5 text-[14px] font-extrabold text-[#216BFF]"
                  : "block rounded-xl px-3 py-2.5 text-[14px] font-semibold text-[#374151] transition hover:bg-[#EFF6FF] hover:text-[#216BFF]"
              }
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

