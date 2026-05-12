"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { apiGet } from "@/lib/api";

function normalizeRole(role) {
  const r = String(role ?? "").trim().toLowerCase();
  return r === "admin" || r === "seller" || r === "user" ? r : "";
}

function formatInrPrice(raw) {
  const n = Number(raw);
  if (!Number.isFinite(n)) return "—";
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

export default function DashboardHomeClient() {
  const [role, setRole] = useState("");
  const [recs, setRecs] = useState([]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    apiGet("/api/profile", { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        setRole(normalizeRole(data?.user?.role));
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

  useEffect(() => {
    if (!role) {
      setRecs([]);
      return;
    }
    let cancelled = false;
    const controller = new AbortController();
    apiGet("/api/activity/recommendations?limit=6", { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data?.properties) ? data.properties : [];
        setRecs(list);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setRecs([]);
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [role]);

  const cards = useMemo(() => {
    const common = [
      {
        href: "/dashboard/profile",
        title: "My Profile",
        desc: "Name, email, and phone on file.",
        roles: ["user", "seller", "admin"],
      },
      {
        href: "/dashboard/saved",
        title: "Saved Properties",
        desc: "Listings you have bookmarked.",
        roles: ["user", "seller", "admin"],
      },
    ];

    const seller = [
      {
        href: "/dashboard/my-properties",
        title: "My Properties",
        desc: "Your listings and their approval status.",
        roles: ["seller"],
      },
      {
        href: "/dashboard/inquiries",
        title: "Leads",
        desc: "Inquiries received on your listings.",
        roles: ["seller"],
      },
    ];

    const admin = [
      {
        href: "/dashboard/admin/properties",
        title: "Admin Properties",
        desc: "Approve or reject pending listings.",
        roles: ["admin"],
      },
      {
        href: "/dashboard/admin/inquiries",
        title: "Admin Inquiries",
        desc: "Manage inquiry status updates.",
        roles: ["admin"],
      },
      {
        href: "/dashboard/admin/agents",
        title: "Admin Agents",
        desc: "Approve or reject agent applications.",
        roles: ["admin"],
      },
    ];

    const all = [...common, ...seller, ...admin];
    if (!role) return common;
    return all.filter((c) => c.roles.includes(role));
  }, [role]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Welcome</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">
          Choose a section from the sidebar or open one of the shortcuts below.
        </p>
      </div>

      {recs.length > 0 ? (
        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-sm ring-1 ring-black/4">
          <h2 className="text-[17px] font-bold text-[#111827]">Suggested for you</h2>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Based on places you&apos;ve recently browsed — tap a card to open the listing.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recs.map((p) => {
              const slug = p?.slug != null ? String(p.slug).trim() : "";
              if (!slug) return null;
              const lt = String(p?.listing_type || "").toLowerCase();
              const tag = lt === "rent" ? "Rent" : lt === "sale" ? "Sale" : "";
              const cover = p?.cover_image ? String(p.cover_image) : "";
              return (
                <Link
                  key={String(p.id ?? slug)}
                  href={`/india/listing/${encodeURIComponent(slug)}`}
                  className="flex gap-3 rounded-xl border border-[#EEF2F7] bg-[#FAFBFD] p-3 text-left transition hover:border-[#216BFF]/35 hover:bg-white"
                >
                  <div className="relative h-[72px] w-[96px] shrink-0 overflow-hidden rounded-lg bg-[#E8ECF2]">
                    {cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={cover} alt="" className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[14px] font-semibold leading-snug text-[#111827]">
                      {String(p?.title || "Listing").trim()}
                    </p>
                    <p className="mt-1 text-[13px] font-bold text-[#216BFF]">{formatInrPrice(p?.price)}</p>
                    <p className="mt-0.5 truncate text-[12px] text-[#64748B]">
                      {[String(p?.city || "").trim(), String(p?.locality || "").trim()].filter(Boolean).join(" · ") ||
                        "India"}
                    </p>
                    {tag ? (
                      <span className="mt-2 inline-block rounded-full bg-[#EEF4FF] px-2 py-0.5 text-[11px] font-bold text-[#216BFF]">
                        {tag}
                      </span>
                    ) : null}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-sm ring-1 ring-black/4 transition hover:border-[#216BFF]/30 hover:shadow-md"
          >
            <p className="text-[16px] font-bold text-[#216BFF]">{c.title}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-[#64748B]">{c.desc}</p>
            <span className="mt-4 inline-block text-[13px] font-bold text-[#111827]">Open →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

