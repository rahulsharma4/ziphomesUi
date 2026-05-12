"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";

function normalizeRole(role) {
  const r = String(role ?? "").trim().toLowerCase();
  return r === "admin" || r === "seller" || r === "user" ? r : "";
}

function statusStyle(status) {
  const s = String(status ?? "").trim().toLowerCase();
  if (s === "approved") return "bg-emerald-50 text-emerald-800 ring-emerald-100";
  if (s === "rejected") return "bg-rose-50 text-rose-800 ring-rose-100";
  return "bg-amber-50 text-amber-900 ring-amber-100";
}

function statusLabel(status) {
  const s = String(status ?? "").trim().toLowerCase();
  if (s === "approved") return "Live";
  if (s === "rejected") return "Rejected";
  return "Pending review";
}

function formatDate(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function imgCounts(p) {
  const total = Number(p?.images_total ?? 0) || 0;
  const pending = Number(p?.images_pending ?? 0) || 0;
  const approved = Number(p?.images_approved ?? 0) || 0;
  const rejected = Number(p?.images_rejected ?? 0) || 0;
  return { total, pending, approved, rejected };
}

export default function OwnerListingsSellerClient() {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();

  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [rows, setRows] = useState([]);

  useEffect(() => {
    if (!hydrated) return;
    if (!isAuthenticated) {
      setStatus("anon");
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");
    setRows([]);

    apiGet("/api/profile", { signal: controller.signal })
      .then((profile) => {
        if (cancelled) return null;
        const role = normalizeRole(profile?.user?.role);
        if (role !== "seller") {
          setStatus("not-seller");
          return null;
        }
        return apiGet("/api/my-properties", { signal: controller.signal });
      })
      .then((data) => {
        if (cancelled || !data) return;
        setRows(Array.isArray(data?.properties) ? data.properties : []);
        setStatus("ready");
      })
      .catch((e) => {
        if (cancelled) return;
        if (e && e.name === "AbortError") return;
        setErrorMessage(getErrorMessage(e));
        setStatus("error");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [hydrated, isAuthenticated]);

  const cards = useMemo(() => {
    return rows.map((p) => {
      const s = String(p?.status ?? "").trim().toLowerCase();
      const isApproved = s === "approved";
      const slug = String(p?.slug ?? "").trim();
      const publicUrl = isApproved && slug ? `/india/listing/${encodeURIComponent(slug)}` : "";
      return {
        id: Number(p?.id ?? 0),
        title: String(p?.title ?? "").trim() || "—",
        createdAt: formatDate(p?.created_at),
        status: s || "pending",
        city: String(p?.city ?? "").trim(),
        locality: String(p?.locality ?? "").trim(),
        cover: String(p?.cover_image ?? "").trim(),
        publicUrl,
        counts: imgCounts(p),
      };
    });
  }, [rows]);

  function redirectToLogin() {
    const loc = typeof window !== "undefined" ? window.location : null;
    const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "/india/sell/owner-listings";
    router.replace(buildLoginUrl({ next }));
  }

  return (
    <section id="start" className="mt-16 scroll-mt-24" aria-label="Your owner listings">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-[22px] font-bold text-[#0f294a]">Your owner listings</h2>
          <p className="mt-1 text-[14px] text-[#64748B]">
            Add, edit, upload images, and track approval status for your listings.
          </p>
        </div>
        <Link
          href="/dashboard/add-property"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-[#216BFF] px-4 text-[13px] font-extrabold text-white hover:bg-[#1B5AF0]"
        >
          + Add property
        </Link>
      </div>

      {status === "anon" ? (
        <div className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-6 text-[14px] text-[#475569] ring-1 ring-black/4">
          <p className="font-semibold">Login as Seller to manage your listings.</p>
          <button
            type="button"
            onClick={redirectToLogin}
            className="mt-4 inline-flex h-10 items-center justify-center rounded-xl bg-[#111827] px-4 text-[13px] font-extrabold text-white"
          >
            Login
          </button>
        </div>
      ) : null}

      {status === "not-seller" ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-[14px] text-amber-900">
          This section is for <span className="font-bold">Seller</span> accounts only.
        </div>
      ) : null}

      {status === "loading" ? (
        <p className="mt-6 text-[14px] font-semibold text-[#64748B]">Loading your listings…</p>
      ) : null}

      {status === "error" ? (
        <p className="mt-6 text-[14px] font-semibold text-[#EF4444]">{errorMessage}</p>
      ) : null}

      {status === "ready" ? (
        cards.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-6 text-[14px] text-[#475569] ring-1 ring-black/4">
            No listings yet. Click <span className="font-bold">Add property</span> to post your first owner listing.
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {cards.map((c) => (
              <div key={c.id} className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white shadow-sm ring-1 ring-black/4">
                <div className="flex items-start justify-between gap-3 border-b border-[#F1F5F9] px-5 py-4">
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-[#64748B]">Created: {c.createdAt}</p>
                    <p className="mt-1 line-clamp-2 text-[15px] font-extrabold text-[#111827]">{c.title}</p>
                    <p className="mt-1 text-[12px] font-semibold text-[#64748B]">
                      {[c.locality, c.city].filter(Boolean).join(", ")}
                    </p>
                  </div>
                  <span className={`inline-flex shrink-0 rounded-full px-3 py-1 text-[12px] font-bold ring-1 ${statusStyle(c.status)}`}>
                    {statusLabel(c.status)}
                  </span>
                </div>

                <div className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    {c.counts.pending > 0 ? (
                      <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-extrabold text-amber-900 ring-1 ring-amber-100">
                        Pending images: {c.counts.pending}
                      </span>
                    ) : null}
                    {c.counts.approved > 0 ? (
                      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-900 ring-1 ring-emerald-100">
                        Approved images: {c.counts.approved}
                      </span>
                    ) : null}
                    {c.counts.rejected > 0 ? (
                      <span className="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-extrabold text-rose-900 ring-1 ring-rose-100">
                        Rejected images: {c.counts.rejected}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {c.publicUrl ? (
                      <Link
                        href={c.publicUrl}
                        className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[13px] font-extrabold text-[#111827] hover:bg-[#F9FAFB]"
                      >
                        View live
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[13px] font-extrabold text-[#111827] opacity-60"
                        disabled
                        title="Listing will be visible once admin approves it."
                      >
                        View live
                      </button>
                    )}
                    <Link
                      href={`/dashboard/edit-property/${encodeURIComponent(String(c.id))}`}
                      className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[13px] font-extrabold text-[#111827] hover:bg-[#F9FAFB]"
                    >
                      Edit / Images
                    </Link>
                    <Link
                      href="/dashboard/inquiries"
                      className="inline-flex h-10 items-center justify-center rounded-xl bg-[#111827] text-[13px] font-extrabold text-white hover:brightness-110"
                      title="Open seller leads inbox"
                    >
                      Leads inbox
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : null}
    </section>
  );
}

