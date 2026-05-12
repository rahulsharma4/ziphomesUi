"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiGet, apiPut } from "@/lib/api";
import { propertyCtaPrimary, propertyCtaSecondary } from "@/features/ui/propertyCtaStyles";
import { getErrorMessage } from "@/lib/error";

function formatPriceInr(price) {
  const n = Number(price);
  if (!Number.isFinite(n)) return "₹—";
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

function formatDate(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function formatType(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return "—";
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

function formatListingType(raw) {
  const s = String(raw ?? "").trim().toLowerCase();
  if (s === "rent") return "For Rent";
  if (s === "sale") return "For Sale";
  return "";
}

function formatPriceLabel(raw) {
  const formatted = formatPriceInr(raw);
  return formatted === "₹—" ? "Price not set" : formatted;
}

function statusLabel(s) {
  const v = String(s ?? "").trim().toLowerCase();
  if (v === "approved") return "Live";
  if (v === "rejected") return "Rejected";
  return "Pending Review";
}

export default function AdminPropertiesClient() {
  const router = useRouter();
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [properties, setProperties] = useState([]);
  const [loadingById, setLoadingById] = useState({});
  const [actionErrorById, setActionErrorById] = useState({});
  const [imageErrorById, setImageErrorById] = useState({});
  const mountedRef = useRef(true);
  const actionControllersRef = useRef({});
  const successTimeoutRef = useRef(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (successTimeoutRef.current) window.clearTimeout(successTimeoutRef.current);
      successTimeoutRef.current = null;

      const controllers = actionControllersRef.current;
      for (const k of Object.keys(controllers)) {
        try {
          controllers[k].abort();
        } catch {}
      }
      actionControllersRef.current = {};
    };
  }, []);

  useEffect(() => {
    const ids = new Set(properties.map((p) => Number(p && p.id)).filter((n) => Number.isFinite(n)));

    function pruneStateMap(setter) {
      setter((prev) => {
        const keys = Object.keys(prev);
        if (keys.length === 0) return prev;
        let changed = false;
        const next = { ...prev };
        for (const k of keys) {
          const id = Number(k);
          if (!ids.has(id)) {
            delete next[k];
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    }

    pruneStateMap(setLoadingById);
    pruneStateMap(setActionErrorById);
    pruneStateMap(setImageErrorById);

    // Abort + prune controllers for removed rows.
    for (const k of Object.keys(actionControllersRef.current)) {
      const id = Number(k);
      if (!ids.has(id)) {
        try {
          actionControllersRef.current[k].abort();
        } catch {}
        delete actionControllersRef.current[k];
      }
    }
  }, [properties]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");
    setSuccessMessage("");
    setProperties([]);

    apiGet("/api/profile", { signal: controller.signal })
      .then((profile) => {
        if (cancelled) return null;
        const role = profile?.user?.role != null ? String(profile.user.role).toLowerCase() : "";
        if (role !== "admin") {
          router.replace("/dashboard");
          return null;
        }
        return apiGet("/api/admin/properties?status=pending", { signal: controller.signal });
      })
      .then((data) => {
        if (cancelled || !data) return;
        const rows = Array.isArray(data.properties) ? data.properties : [];
        setProperties(rows);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setErrorMessage(getErrorMessage(err));
        setStatus("error");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [router]);

  const rows = useMemo(() => {
    return properties.map((p) => ({
      id: p.id,
      title: String(p.title ?? "").trim(),
      priceLabel: formatPriceLabel(p.price),
      city: String(p.city ?? "").trim(),
      locality: String(p.locality ?? "").trim(),
      typeLabel: formatType(p.type),
      listingTypeLabel: formatListingType(p.listing_type),
      createdAtLabel: formatDate(p.created_at),
      coverImage: String(p.cover_image ?? "").trim(),
      status: String(p.status ?? "").trim().toLowerCase() || "pending",
    }));
  }, [properties]);

  async function onApprove(id) {
    const pid = Number(id);
    if (!Number.isFinite(pid) || pid < 1) return;
    if (loadingById[pid]) return;
    setLoadingById((prev) => ({ ...prev, [pid]: true }));
    setActionErrorById((prev) => ({ ...prev, [pid]: "" }));
    setSuccessMessage("");
    if (successTimeoutRef.current) window.clearTimeout(successTimeoutRef.current);
    successTimeoutRef.current = null;

    if (actionControllersRef.current[pid]) {
      try {
        actionControllersRef.current[pid].abort();
      } catch {}
    }
    actionControllersRef.current[pid] = new AbortController();
    try {
      await apiPut(
        `/api/admin/properties/${pid}/approve`,
        {},
        { signal: actionControllersRef.current[pid].signal },
      );
      if (!mountedRef.current) return;
      setProperties((prev) => prev.filter((p) => Number(p.id) !== pid));
      setSuccessMessage("Approved successfully");
      successTimeoutRef.current = window.setTimeout(() => {
        successTimeoutRef.current = null;
        if (!mountedRef.current) return;
        setSuccessMessage("");
      }, 2500);
    } catch (err) {
      const msg = getErrorMessage(err);
      if (err && err.name === "AbortError") return;
      if (!mountedRef.current) return;
      setActionErrorById((prev) => ({ ...prev, [pid]: msg }));
    } finally {
      if (actionControllersRef.current[pid]) delete actionControllersRef.current[pid];
      setLoadingById((prev) => {
        if (!prev[pid]) return prev;
        const next = { ...prev };
        delete next[pid];
        return next;
      });
    }
  }

  async function onReject(id, title) {
    const pid = Number(id);
    if (!Number.isFinite(pid) || pid < 1) return;
    if (loadingById[pid]) return;
    const reason = window.prompt(`Reject "${String(title ?? "").trim() || "this property"}" — reason?`, "");
    if (reason == null) return;
    const trimmed = String(reason).trim();
    if (!trimmed) {
      setActionErrorById((prev) => ({ ...prev, [pid]: "Rejection reason is required" }));
      return;
    }

    setLoadingById((prev) => ({ ...prev, [pid]: true }));
    setActionErrorById((prev) => ({ ...prev, [pid]: "" }));
    setSuccessMessage("");
    if (successTimeoutRef.current) window.clearTimeout(successTimeoutRef.current);
    successTimeoutRef.current = null;

    if (actionControllersRef.current[pid]) {
      try {
        actionControllersRef.current[pid].abort();
      } catch {}
    }
    actionControllersRef.current[pid] = new AbortController();
    try {
      await apiPut(
        `/api/admin/properties/${pid}/reject`,
        { rejection_reason: trimmed },
        { signal: actionControllersRef.current[pid].signal },
      );
      if (!mountedRef.current) return;
      setProperties((prev) => prev.filter((p) => Number(p.id) !== pid));
      setSuccessMessage("Rejected successfully");
      successTimeoutRef.current = window.setTimeout(() => {
        successTimeoutRef.current = null;
        if (!mountedRef.current) return;
        setSuccessMessage("");
      }, 2500);
    } catch (err) {
      const msg = getErrorMessage(err);
      if (err && err.name === "AbortError") return;
      if (!mountedRef.current) return;
      setActionErrorById((prev) => ({ ...prev, [pid]: msg }));
    } finally {
      if (actionControllersRef.current[pid]) delete actionControllersRef.current[pid];
      setLoadingById((prev) => {
        if (!prev[pid]) return prev;
        const next = { ...prev };
        delete next[pid];
        return next;
      });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Admin Properties</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">Pending listings awaiting moderation.</p>
      </div>

      {successMessage ? (
        <p className="text-[14px] font-medium text-emerald-700">{successMessage}</p>
      ) : null}

      {status === "loading" ? (
        <p className="text-[14px] font-medium text-[#64748B]">Fetching data...</p>
      ) : status === "error" ? (
        <p className="text-[14px] font-medium text-[#EF4444]">{errorMessage}</p>
      ) : rows.length === 0 ? (
        <p className="text-[14px] font-medium text-[#64748B]">No pending properties.</p>
      ) : (
        <ul className="space-y-3">
          {rows.map((p, idx) => (
            <li
              key={p.id ?? `row-${idx}`}
              className="rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-[0_6px_22px_rgba(15,23,42,0.06)] ring-1 ring-black/[0.04] sm:flex sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0 sm:flex sm:min-w-0 sm:items-center sm:gap-4">
                <div className="mb-3 h-14 w-14 overflow-hidden rounded-xl bg-[#EEF1F5] ring-1 ring-black/[0.06] sm:mb-0 sm:h-16 sm:w-16">
                  {p.coverImage && !imageErrorById[p.id] ? (
                    <img
                      src={p.coverImage}
                      alt={`${String(p.title ?? "").trim() || "Property"} cover image`}
                      className="h-full w-full object-cover"
                      onError={() => {
                        setImageErrorById((prev) => ({ ...prev, [p.id]: true }));
                      }}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[11px] font-bold text-[#94A3B8]">
                      No Image
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-bold uppercase tracking-wide text-[#94A3B8]">{statusLabel(p.status)}</p>
                  <p className="text-[16px] font-bold leading-snug text-[#111827]">
                    {p.title || "Untitled property"}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#64748B]">
                    {p.city || "Unknown location"}
                    {p.locality ? ` · ${p.locality}` : ""}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#64748B]">
                    {p.priceLabel} · {p.typeLabel}
                    {p.listingTypeLabel ? ` · ${p.listingTypeLabel}` : ""}
                  </p>
                  {p.createdAtLabel ? (
                    <p className="mt-1 text-[13px] font-medium text-[#64748B]">{p.createdAtLabel}</p>
                  ) : null}
                </div>
                {actionErrorById[p.id] ? (
                  <p className="mt-2 text-[13px] font-medium text-[#EF4444]">{actionErrorById[p.id]}</p>
                ) : null}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-0 sm:shrink-0">
                <button
                  type="button"
                  disabled={!!loadingById[p.id]}
                  onClick={() => onApprove(p.id)}
                  className={`${propertyCtaPrimary} disabled:pointer-events-none disabled:opacity-60`}
                >
                  Approve
                </button>
                <button
                  type="button"
                  disabled={!!loadingById[p.id]}
                  onClick={() => onReject(p.id, p.title)}
                  className={`${propertyCtaSecondary} disabled:pointer-events-none disabled:opacity-60`}
                >
                  Reject
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

