"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { apiDelete, apiGet } from "@/lib/api";
import { propertyCtaSecondary } from "@/features/ui/propertyCtaStyles";
import { getErrorMessage } from "@/lib/error";

function normalizeRole(role) {
  const r = String(role ?? "").trim().toLowerCase();
  return r === "admin" || r === "seller" || r === "user" ? r : "";
}


function formatPriceInr(price) {
  const n = Number(price);
  if (!Number.isFinite(n)) return "₹—";
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

function mapPropertyToListingCard(p) {
  const bhk = p?.bhk != null ? Number(p.bhk) : 0;
  const unit = p?.area_unit ?? "sqft";
  const areaDisplay = p?.area != null ? `${Number(p.area)} ${unit}` : "—";
  const typeRaw = (p?.type && String(p.type)) || "flat";
  const propertyType = typeRaw.charAt(0).toUpperCase() + typeRaw.slice(1);

  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    cardTitle: p.title,
    priceDisplay: formatPriceInr(p.price),
    city: p.city,
    locality: p.locality,
    district: `${p.city} · ${p.locality}`,
    address: `${p.locality}, ${p.city}`,
    beds: bhk,
    bhkLabel: bhk ? `${bhk} BHK` : "—",
    sqft: areaDisplay,
    areaDisplay,
    propertyType,
    images: p.cover_image ? [p.cover_image] : [],
    badges: [],
    agent: { name: "Listed on Ziphomz", initials: "Z" },
  };
}

function SellerPropertyCard({
  listing,
  status,
  createdAtLabel,
  imageCounts,
  onEdit,
  onDelete,
  busy,
  canEdit,
}) {
  const img = Array.isArray(listing.images) ? listing.images[0] : null;
  const statusRaw = String(status ?? "").trim().toLowerCase();
  const isApproved = statusRaw === "approved";
  const isRejected = statusRaw === "rejected";
  const href =
    isApproved && listing.slug != null && String(listing.slug).trim() !== ""
      ? `/india/listing/${encodeURIComponent(String(listing.slug).trim())}`
      : null;

  return (
    <div className="group overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white shadow-sm ring-1 ring-black/[0.04] transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3 border-b border-[#F1F5F9] px-5 py-4">
        <div>
          <p className="text-[12px] font-semibold text-[#64748B]">{createdAtLabel}</p>
          <p className="mt-0.5 text-[12px] font-medium text-[#64748B]">{statusHelperText(status)}</p>
        </div>
        <span className={`inline-flex shrink-0 rounded-full px-3 py-1 text-[12px] font-bold ring-1 ${statusStyle(status)}`}>
          {statusLabel(status)}
        </span>
      </div>

      <div className="relative aspect-[16/9] w-full bg-[#EEF1F5]">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img}
            alt=""
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.01]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-center">
            <p className="text-[12px] font-semibold text-[#94A3B8]">No image uploaded yet</p>
            <p className="text-[11px] font-medium text-[#A3B1C2]">Add one from Edit → Upload</p>
          </div>
        )}

        {imageCounts && imageCounts.total > 0 ? (
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2">
            {imageCounts.pending > 0 ? (
              <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-extrabold text-amber-900 ring-1 ring-amber-100">
                Pending: {imageCounts.pending}
              </span>
            ) : null}
            {imageCounts.approved > 0 ? (
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-900 ring-1 ring-emerald-100">
                Approved: {imageCounts.approved}
              </span>
            ) : null}
            {imageCounts.rejected > 0 ? (
              <span className="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-extrabold text-rose-900 ring-1 ring-rose-100">
                Rejected: {imageCounts.rejected}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[20px] font-extrabold tracking-tight text-[#216BFF]">{listing.priceDisplay}</p>
            <p className="mt-1 line-clamp-2 text-[15px] font-bold text-[#111827]">
              {href ? (
                <Link href={href} className="hover:underline">
                  {listing.cardTitle ?? listing.title}
                </Link>
              ) : (
                listing.cardTitle ?? listing.title
              )}
            </p>
            <p className="mt-1 text-[13px] font-medium text-[#64748B]">
              {listing.city}, {listing.locality}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-[#F1F5F9] bg-[#FAFBFC] p-3 text-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#94A3B8]">BHK</p>
            <p className="mt-0.5 text-[12px] font-extrabold text-[#334155]">{listing.bhkLabel}</p>
          </div>
          <div className="border-x border-[#F1F5F9]">
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#94A3B8]">Area</p>
            <p className="mt-0.5 text-[12px] font-extrabold text-[#334155]">{listing.areaDisplay}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#94A3B8]">Type</p>
            <p className="mt-0.5 text-[12px] font-extrabold text-[#334155]">{listing.propertyType}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {href ? (
            <Link className={`${propertyCtaSecondary} w-full`} href={href}>
              View
            </Link>
          ) : (
            <button
              type="button"
              className={`${propertyCtaSecondary} w-full disabled:pointer-events-none disabled:opacity-60`}
              disabled
              title={
                isRejected
                  ? "This listing is rejected. Edit and resubmit to get it reviewed again."
                  : "This listing is not live yet. You can view it once it is approved."
              }
            >
              View
            </button>
          )}
          <button
            type="button"
            disabled={!canEdit || busy}
            title={!canEdit ? "Only pending listings can be edited" : ""}
            onClick={onEdit}
            className={`${propertyCtaSecondary} w-full disabled:pointer-events-none disabled:opacity-60`}
          >
            Edit
          </button>
          {isRejected ? (
            <button
              type="button"
              disabled={busy}
              onClick={onEdit}
              className={`${propertyCtaSecondary} w-full disabled:pointer-events-none disabled:opacity-60`}
              title="Resubmit by editing this listing"
            >
              Resubmit
            </button>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={onDelete}
              className={`${propertyCtaSecondary} w-full disabled:pointer-events-none disabled:opacity-60`}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function statusStyle(status) {
  const s = String(status ?? "").toLowerCase();
  if (s === "approved") return "bg-emerald-50 text-emerald-800 ring-emerald-100";
  if (s === "rejected") return "bg-rose-50 text-rose-800 ring-rose-100";
  return "bg-amber-50 text-amber-900 ring-amber-100";
}

function formatDate(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function statusLabel(status) {
  const s = String(status ?? "").toLowerCase();
  if (s === "approved") return "Live";
  if (s === "rejected") return "Rejected";
  return "Under review";
}

function statusHelperText(status) {
  const s = String(status ?? "").toLowerCase();
  if (s === "approved") return "Your listing is visible to users";
  if (s === "rejected") return "Please edit and resubmit";
  return "Your listing is being reviewed";
}

export default function MyPropertiesClient() {
  const router = useRouter();
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [properties, setProperties] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [actionErrorById, setActionErrorById] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");
    setProperties([]);

    apiGet("/api/profile", { signal: controller.signal })
      .then((profile) => {
        if (cancelled) return null;
        const role = normalizeRole(profile?.user?.role);
        if (role !== "seller") {
          router.replace("/dashboard");
          return null;
        }
        return apiGet(`/api/my-properties?page=${page}&limit=10`, { signal: controller.signal });
      })
      .then((data) => {
        if (cancelled || !data) return;
        const rows = Array.isArray(data.properties) ? data.properties : [];
        const tp = Number(data.totalPages);
        const nextTotalPages = Number.isFinite(tp) && tp >= 1 ? tp : 1;
        setTotalPages(nextTotalPages);

        // If the backend total pages shrank (e.g. after deletes), clamp page and refetch.
        if (page > nextTotalPages) {
          setPage(nextTotalPages);
          return;
        }

        // If we landed on an empty page but there are earlier pages, step back.
        if (rows.length === 0 && page > 1) {
          setPage(page - 1);
          return;
        }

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
  }, [page, router]);

  const rows = useMemo(() => {
    return properties.map((p) => ({
      key: p.id,
      listing: mapPropertyToListingCard(p),
      status: p.status,
      createdAt: formatDate(p.created_at),
      imageCounts: {
        total: Number(p.images_total ?? 0) || 0,
        pending: Number(p.images_pending ?? 0) || 0,
        approved: Number(p.images_approved ?? 0) || 0,
        rejected: Number(p.images_rejected ?? 0) || 0,
      },
    }));
  }, [properties]);

  async function onDelete(id, title) {
    const pid = Number(id);
    if (!Number.isFinite(pid) || pid < 1) return;
    if (actionLoadingId != null) return;
    const ok = window.confirm(`Delete "${String(title ?? "").trim() || "this property"}"?`);
    if (!ok) return;

    setActionLoadingId(pid);
    setActionErrorById((prev) => ({ ...prev, [pid]: "" }));
    setSuccessMessage("");
    try {
      await apiDelete(`/api/properties/${pid}`);
      setProperties((prev) => {
        const next = prev.filter((p) => Number(p.id) !== pid);
        if (next.length === 0 && page > 1) {
          // Move to the previous page to avoid "empty page" after deleting the last item.
          setPage((p) => Math.max(1, p - 1));
        }
        return next;
      });
      setSuccessMessage("Property deleted successfully");
      window.setTimeout(() => setSuccessMessage(""), 2500);
    } catch (err) {
      const msg = getErrorMessage(err);
      setActionErrorById((prev) => ({ ...prev, [pid]: msg }));
    } finally {
      setActionLoadingId(null);
    }
  }

  function onEdit(id) {
    const pid = Number(id);
    if (!Number.isFinite(pid) || pid < 1) return;
    if (actionLoadingId != null) return;
    router.push(`/dashboard/edit-property/${pid}`);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">My Properties</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">Your listings and their approval status.</p>
      </div>
      {successMessage ? (
        <p className="text-[14px] font-medium text-emerald-700">{successMessage}</p>
      ) : null}

      {status === "loading" ? (
        <p className="text-[14px] font-medium text-[#64748B]">Fetching data...</p>
      ) : status === "error" ? (
        <p className="text-[14px] font-medium text-[#EF4444]">{errorMessage}</p>
      ) : rows.length === 0 ? (
        <p className="text-[14px] font-medium text-[#64748B]">No properties yet.</p>
      ) : (
        <>
          <div className="mx-auto w-full max-w-[1040px] pb-10">
            <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
              {rows.map((row) => (
                <div key={row.key} className="space-y-2">
                  {(() => {
                    const statusRaw = String(row.status ?? "pending").toLowerCase();
                    const isBusy = actionLoadingId === row.key;
                    const canEdit = statusRaw === "pending";
                    return (
                      <>
                        <SellerPropertyCard
                          listing={row.listing}
                          status={row.status}
                          createdAtLabel={row.createdAt}
                          imageCounts={row.imageCounts}
                          busy={isBusy}
                          canEdit={canEdit}
                          onEdit={() => onEdit(row.key)}
                          onDelete={() => onDelete(row.key, row.listing?.title)}
                        />
                        {actionErrorById[row.key] ? (
                          <p className="text-[13px] font-medium text-[#EF4444]">{actionErrorById[row.key]}</p>
                        ) : null}
                      </>
                    );
                  })()}
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={page === 1 || status === "loading" || actionLoadingId != null}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className={`${propertyCtaSecondary} w-full disabled:pointer-events-none disabled:opacity-60`}
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page === totalPages || status === "loading" || actionLoadingId != null}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className={`${propertyCtaSecondary} w-full disabled:pointer-events-none disabled:opacity-60`}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

