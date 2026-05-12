"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import { apiDelete, apiGet, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function formatDateTime(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function formatPriceInr(price) {
  const n = Number(price);
  if (!Number.isFinite(n)) return "₹—";
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function SearchHistoryClient() {
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [isAuthed, setIsAuthed] = useState(false);
  const [recent, setRecent] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [saved, setSaved] = useState([]);
  const [deletingId, setDeletingId] = useState(null);
  const [deletingRecentSearchId, setDeletingRecentSearchId] = useState(null);
  const [updatingAlertsId, setUpdatingAlertsId] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");

    apiGet("/api/profile", { signal: controller.signal })
      .then(() => {
        if (cancelled) return null;
        setIsAuthed(true);
        return Promise.all([
          apiGet("/api/activity/recently-viewed?limit=20", { signal: controller.signal }),
          apiGet("/api/activity/recent-searches?limit=30", { signal: controller.signal }),
          apiGet("/api/activity/saved-searches?limit=30", { signal: controller.signal }),
        ]);
      })
      .then((all) => {
        if (cancelled || !all) return;
        const [recentRes, recentSearchRes, savedRes] = all;
        setRecent(Array.isArray(recentRes?.items) ? recentRes.items : []);
        setRecentSearches(Array.isArray(recentSearchRes?.items) ? recentSearchRes.items : []);
        setSaved(Array.isArray(savedRes?.items) ? savedRes.items : []);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setIsAuthed(false);
        setStatus("success");
        setErrorMessage("");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const recentCards = useMemo(() => {
    return recent.map((r) => ({
      key: `${r.property_id}-${r.viewed_at}`,
      href: r.slug ? `/india/listing/${encodeURIComponent(String(r.slug))}` : "/india/sale",
      title: String(r.title ?? "").trim() || "Property",
      subtitle: [String(r.city ?? "").trim(), String(r.locality ?? "").trim()].filter(Boolean).join(" · "),
      price: formatPriceInr(r.price),
      viewedAt: formatDateTime(r.viewed_at),
    }));
  }, [recent]);

  const savedCards = useMemo(() => {
    return saved.map((s) => ({
      id: s.id,
      href: String(s.url ?? "").trim() || "/",
      label: String(s.label ?? "").trim() || "Saved search",
      createdAt: formatDateTime(s.created_at),
      alertEnabled: Number(s.alert_enabled) === 1,
      alertEmail: Number(s.alert_email) === 1,
      alertInApp: s.alert_in_app === undefined ? true : Number(s.alert_in_app) === 1,
    }));
  }, [saved]);

  async function updateSavedAlerts(searchId, patch) {
    const sid = Number(searchId);
    if (!Number.isFinite(sid) || sid < 1) return;
    const current = saved.find((x) => Number(x.id) === sid);
    if (!current) return;

    const alert_enabled =
      patch.alert_enabled !== undefined
        ? Boolean(patch.alert_enabled)
        : Number(current.alert_enabled) === 1;
    const alert_email =
      patch.alert_email !== undefined ? Boolean(patch.alert_email) : Number(current.alert_email) === 1;
    const alert_in_app =
      patch.alert_in_app !== undefined
        ? Boolean(patch.alert_in_app)
        : current.alert_in_app === undefined
          ? true
          : Number(current.alert_in_app) === 1;

    setUpdatingAlertsId(sid);
    setErrorMessage("");
    try {
      await apiPut(`/api/activity/saved-searches/${sid}/alerts`, {
        alert_enabled,
        alert_email,
        alert_in_app,
      });
      setSaved((prev) =>
        prev.map((x) =>
          Number(x.id) === sid
            ? {
                ...x,
                alert_enabled: alert_enabled ? 1 : 0,
                alert_email: alert_email ? 1 : 0,
                alert_in_app: alert_in_app ? 1 : 0,
              }
            : x,
        ),
      );
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
    } finally {
      setUpdatingAlertsId(null);
    }
  }

  const recentSearchCards = useMemo(() => {
    return recentSearches.map((x) => {
      const href = String(x.url ?? "").trim() || "/";
      let metaObj = null;
      const rawMeta = x.meta;
      if (rawMeta != null && typeof rawMeta === "object" && !Array.isArray(rawMeta)) {
        metaObj = rawMeta;
      } else if (typeof rawMeta === "string") {
        try {
          metaObj = JSON.parse(rawMeta);
        } catch {
          metaObj = null;
        }
      }
      let modeLabel = "";
      const m = metaObj && metaObj.mode != null ? String(metaObj.mode).toLowerCase() : "";
      if (m === "rent") modeLabel = "Rent";
      else if (m === "sale") modeLabel = "Sale";
      const short =
        href.length > 72 ? `${href.slice(0, 69)}…` : href;
      return {
        id: x.id,
        href,
        title: modeLabel ? `${modeLabel} · ${short}` : short,
        searchedAt: formatDateTime(x.searched_at),
      };
    });
  }, [recentSearches]);

  async function onDeleteSaved(id) {
    const sid = Number(id);
    if (!Number.isFinite(sid) || sid < 1) return;
    if (deletingId != null) return;
    setDeletingId(sid);
    try {
      await apiDelete(`/api/activity/saved-searches/${sid}`);
      setSaved((prev) => prev.filter((x) => Number(x.id) !== sid));
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  }

  async function onDeleteRecentSearch(id) {
    const rid = Number(id);
    if (!Number.isFinite(rid) || rid < 1) return;
    if (deletingRecentSearchId != null) return;
    setDeletingRecentSearchId(rid);
    try {
      await apiDelete(`/api/activity/recent-searches/${rid}`);
      setRecentSearches((prev) => prev.filter((x) => Number(x.id) !== rid));
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
    } finally {
      setDeletingRecentSearchId(null);
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      <HomeHeader />
      <main className="mx-auto max-w-[900px] px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-[13px] text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e5af0] hover:underline">
            Home
          </Link>
          <span className="mx-1.5 text-[#CBD5E1]">/</span>
          <span className="font-medium text-[#334155]">Search history</span>
        </nav>

        <div className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-8 shadow-sm">
          <h1 className="text-[28px] font-bold text-[#0f172a]">Search history</h1>
          <p className="mt-2 text-[15px] text-[#64748B]">
            Recently viewed listings, automatically remembered browse searches, and saved searches.
          </p>

          {!isAuthed ? (
            <div className="mt-6 rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-4 text-[14px] text-[#334155]">
              Please{" "}
              <Link className="font-bold text-[#216BFF] hover:underline" href="/login">
                log in
              </Link>{" "}
              to see your activity.
            </div>
          ) : null}

          {errorMessage ? <p className="mt-4 text-[13px] font-semibold text-[#EF4444]">{errorMessage}</p> : null}

          {isAuthed ? (
            <>
              <section className="mt-8">
                <h2 className="text-[13px] font-extrabold uppercase tracking-widest text-[#64748B]">Recently viewed</h2>
                {status === "loading" ? (
                  <p className="mt-3 text-[14px] font-medium text-[#64748B]">Loading...</p>
                ) : recentCards.length === 0 ? (
                  <p className="mt-3 text-[14px] font-medium text-[#64748B]">No recently viewed listings yet.</p>
                ) : (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {recentCards.map((x) => (
                      <Link
                        key={x.key}
                        href={x.href}
                        className="rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-4 text-[14px] hover:bg-white"
                      >
                        <p className="font-extrabold text-[#0f172a]">{x.title}</p>
                        <p className="mt-1 text-[12px] font-semibold text-[#64748B]">{x.subtitle || "India"}</p>
                        <p className="mt-2 text-[13px] font-bold text-[#216BFF]">{x.price}</p>
                        <p className="mt-2 text-[11px] font-semibold text-[#94A3B8]">Viewed: {x.viewedAt}</p>
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              <section className="mt-10">
                <h2 className="text-[13px] font-extrabold uppercase tracking-widest text-[#64748B]">
                  Recent searches (auto)
                </h2>
                <p className="mt-1 text-[12px] font-medium text-[#94A3B8]">
                  Captured when you browse sale/rent results while logged in. Pagination is ignored for dedupe.
                </p>
                {recentSearchCards.length === 0 ? (
                  <p className="mt-3 text-[14px] font-medium text-[#64748B]">No recent searches yet.</p>
                ) : (
                  <div className="mt-4 space-y-2">
                    {recentSearchCards.map((s) => (
                      <div
                        key={s.id}
                        className="flex flex-col gap-2 rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <Link href={s.href} className="block wrap-break-word text-[14px] font-extrabold text-[#0f172a] hover:underline">
                            {s.title}
                          </Link>
                          <p className="mt-1 text-[11px] font-semibold text-[#94A3B8]">Last run: {s.searchedAt}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteRecentSearch(s.id)}
                          disabled={deletingRecentSearchId === s.id}
                          className="rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] px-4 py-2 text-[12px] font-bold text-[#B91C1C] disabled:opacity-60"
                        >
                          {deletingRecentSearchId === s.id ? "Deleting..." : "Remove"}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="mt-10">
                <h2 className="text-[13px] font-extrabold uppercase tracking-widest text-[#64748B]">Saved searches</h2>
                <p className="mt-1 text-[12px] font-medium text-[#94A3B8]">
                  Turn on alerts (stub): first ping goes to your{" "}
                  <Link href="/dashboard/notifications" className="font-bold text-[#216BFF] hover:underline">
                    notifications inbox
                  </Link>
                  ; optional email is logged on the server only until SMTP is configured.
                </p>
                {savedCards.length === 0 ? (
                  <p className="mt-3 text-[14px] font-medium text-[#64748B]">No saved searches yet.</p>
                ) : (
                  <div className="mt-4 space-y-2">
                    {savedCards.map((s) => {
                      const busy = updatingAlertsId === s.id;
                      return (
                        <div
                          key={s.id}
                          className="flex flex-col gap-3 rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] p-4 sm:flex-row sm:items-start sm:justify-between"
                        >
                          <div className="min-w-0 flex-1">
                            <Link href={s.href} className="block truncate text-[14px] font-extrabold text-[#0f172a] hover:underline">
                              {s.label}
                            </Link>
                            <p className="mt-1 text-[11px] font-semibold text-[#94A3B8]">Saved: {s.createdAt}</p>
                            <div className="mt-3 space-y-2 border-t border-[#E8ECF2] pt-3 text-[12px] font-semibold text-[#334155]">
                              <label className="flex cursor-pointer items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={s.alertEnabled}
                                  disabled={busy || deletingId === s.id}
                                  onChange={() => updateSavedAlerts(s.id, { alert_enabled: !s.alertEnabled })}
                                  className="h-4 w-4 accent-[#216BFF]"
                                />
                                Alerts on (listing matcher not wired yet)
                              </label>
                              <label
                                className={`flex cursor-pointer items-center gap-2 ${!s.alertEnabled ? "opacity-50" : ""}`}
                              >
                                <input
                                  type="checkbox"
                                  checked={s.alertEmail}
                                  disabled={busy || deletingId === s.id || !s.alertEnabled}
                                  onChange={() => updateSavedAlerts(s.id, { alert_email: !s.alertEmail })}
                                  className="h-4 w-4 accent-[#216BFF]"
                                />
                                Email — server console stub
                              </label>
                              <label
                                className={`flex cursor-pointer items-center gap-2 ${!s.alertEnabled ? "opacity-50" : ""}`}
                              >
                                <input
                                  type="checkbox"
                                  checked={s.alertInApp}
                                  disabled={busy || deletingId === s.id || !s.alertEnabled}
                                  onChange={() => updateSavedAlerts(s.id, { alert_in_app: !s.alertInApp })}
                                  className="h-4 w-4 accent-[#216BFF]"
                                />
                                In-app
                              </label>
                              {busy ? <p className="text-[11px] font-semibold text-[#64748B]">Updating…</p> : null}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteSaved(s.id)}
                            disabled={deletingId === s.id || busy}
                            className="rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] px-4 py-2 text-[12px] font-bold text-[#B91C1C] disabled:opacity-60 sm:shrink-0"
                          >
                            {deletingId === s.id ? "Deleting..." : "Delete"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </>
          ) : null}
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}

