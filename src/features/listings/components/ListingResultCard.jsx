"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { apiDelete, apiPost, getBaseUrl } from "@/lib/api";
import { parseListingPropertyId } from "@/lib/favoritesHelpers";
import { getErrorMessage } from "@/lib/error";
import { useFavorites } from "@/features/favorites/FavoritesContext";
import { propertyCtaPrimary, propertyCtaSecondary } from "@/features/ui/propertyCtaStyles";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";
import ContactInquiryModal from "@/features/inquiries/ContactInquiryModal";

function resolveImageUrl(raw) {
  const srcRaw = raw != null ? String(raw).trim() : "";
  if (!srcRaw) return "";
  const src = srcRaw.replaceAll("\\", "/");
  if (/^https?:\/\//i.test(src) || src.startsWith("data:") || src.startsWith("blob:")) return src;
  const base = getBaseUrl();
  if (!base) return src.startsWith("/") ? src : `/${src}`;
  return `${base}${src.startsWith("/") ? src : `/${src}`}`;
}

function Badge({ label, tone }) {
  const styles = {
    blue: "bg-[#216BFF]/95 text-white",
    pink: "bg-[#E91E8C] text-white",
    green: "bg-emerald-600/95 text-white",
  };
  return (
    <span
      className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${styles[tone] || styles.blue}`}
    >
      {label}
    </span>
  );
}

export default function ListingResultCard({ listing, variant = "sale", showActions = true }) {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();
  const isAuthed = hydrated && isAuthenticated;
  const propertyId = parseListingPropertyId(listing.id);
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [contactLoading, setContactLoading] = useState(false);
  const [contactMessage, setContactMessage] = useState("");
  const [contactOpen, setContactOpen] = useState(false);
  const [contactError, setContactError] = useState("");
  const saveControllerRef = useRef(null);
  const { favoriteIds, initialized: favoritesInitialized, addFavoriteId, removeFavoriteId } =
    useFavorites();

  useEffect(() => {
    return () => {
      if (saveControllerRef.current) saveControllerRef.current.abort();
    };
  }, []);

  const saveSaved = useMemo(() => {
    return propertyId != null ? favoriteIds.has(propertyId) : false;
  }, [favoriteIds, propertyId]);

  const saveTitle = !isAuthed
    ? "Log in to save this property"
    : !favoritesInitialized
      ? "Fetching your saved properties..."
      : "";

  function redirectToLogin() {
    if (!hydrated) return;
    const loc = typeof window !== "undefined" ? window.location : null;
    const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "";
    router.replace(buildLoginUrl({ next }));
  }

  async function handleSavePropertyClick(e) {
    e.preventDefault();
    e.stopPropagation();
    if (saveLoading || propertyId == null) return;
    if (!isAuthenticated) {
      redirectToLogin();
      return;
    }
    if (saveControllerRef.current) saveControllerRef.current.abort();
    saveControllerRef.current = new AbortController();
    const signal = saveControllerRef.current.signal;
    setSaveLoading(true);
    setSaveError("");
    try {
      if (saveSaved) {
        await apiDelete(`/api/favorites/${propertyId}`, { signal });
        removeFavoriteId(propertyId);
      } else {
        await apiPost(
          "/api/favorites",
          { property_id: propertyId },
          { signal },
        );
        addFavoriteId(propertyId);
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
      if (signal && signal.aborted) return;
      setSaveError(getErrorMessage(err));
    } finally {
      if (signal && signal.aborted) return;
      setSaveLoading(false);
    }
  }

  async function handleContactClick(e) {
    e.preventDefault();
    e.stopPropagation();
    if (contactLoading || propertyId == null) return;
    if (!isAuthenticated) {
      redirectToLogin();
      return;
    }
    setContactError("");
    setContactMessage("");
    setContactOpen(true);
  }

  async function submitContact(message) {
    if (contactLoading || propertyId == null) return;
    setContactLoading(true);
    setContactError("");
    try {
      await apiPost("/api/inquiries", { property_id: propertyId, message: String(message || "") });
      setContactMessage("Inquiry sent.");
      setContactOpen(false);
      window.setTimeout(() => setContactMessage(""), 2500);
    } catch (err) {
      setContactError(getErrorMessage(err));
    } finally {
      setContactLoading(false);
    }
  }

  const isRent = variant === "rent";
  const segment =
    listing.slug != null && String(listing.slug).trim() !== ""
      ? String(listing.slug).trim()
      : listing.id;
  const href = `/india/listing/${encodeURIComponent(segment)}`;
  const heroImage = resolveImageUrl(listing.images?.[0]);
  const title = listing.cardTitle ?? listing.title;
  const city = listing.city ?? listing.district?.split("·")[0]?.trim() ?? "";
  const locality = listing.locality ?? listing.district?.split("·")[1]?.trim() ?? "";
  const locationLine =
    city && locality ? `${city}, ${locality}` : listing.address ?? listing.district ?? "";
  const bhkLabel = listing.bhkLabel ?? (listing.beds === 0 ? "—" : `${listing.beds} BHK`);
  const propertyType = listing.propertyType ?? "Flat";
  const areaLine = listing.areaDisplay ?? listing.sqft;

  return (
    <>
      <ContactInquiryModal
        open={contactOpen}
        pending={contactLoading}
        error={contactError}
        onClose={() => setContactOpen(false)}
        onSend={submitContact}
      />
      <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_28px_rgba(15,23,42,0.08)] ring-1 ring-black/[0.06] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(15,23,42,0.12)] hover:ring-[#216BFF]/18">
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#EEF1F5]">
        <Link href={href} className="absolute inset-0 z-[1]" aria-label={title} />
        {heroImage ? (
          <Image
            src={heroImage}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 400px"
          />
        ) : null}
        <div className="pointer-events-none absolute left-3 right-3 top-3 z-[2] flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {listing.badges?.map((b) => (
              <Badge key={b.label} label={b.label} tone={b.tone} />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col border-t border-[#F1F5F9] p-4 sm:p-5">
        <p className="text-[22px] font-extrabold leading-tight tracking-tight text-[#216BFF] sm:text-[24px]">
          {listing.priceDisplay}
        </p>
        <h2 className="mt-2 text-[16px] font-bold leading-snug text-[#111827] sm:text-[17px]">
          <Link href={href} className="hover:text-[#216BFF]">
            {title}
          </Link>
        </h2>
        <p className="mt-1.5 text-[14px] font-medium text-[#6B7280]">{locationLine}</p>

        <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-[#F1F5F9] py-3 text-center">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#9CA3AF]">BHK</dt>
            <dd className="mt-0.5 text-[14px] font-bold text-[#374151]">{bhkLabel}</dd>
          </div>
          <div className="border-x border-[#F1F5F9]">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#9CA3AF]">Area</dt>
            <dd className="mt-0.5 text-[14px] font-bold text-[#374151]">{areaLine}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#9CA3AF]">Type</dt>
            <dd className="mt-0.5 text-[14px] font-bold text-[#374151]">{propertyType}</dd>
          </div>
        </dl>

        {listing.commute ? (
          <p className="mt-3 text-[12px] font-medium text-[#64748B]">{listing.commute}</p>
        ) : null}

        <p className="mt-3 text-[12px] text-[#94A3B8]">
          Listed by <span className="font-semibold text-[#6B7280]">{listing.agent.name}</span>
        </p>

        {showActions ? (
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link href={href} className={propertyCtaSecondary}>
              View Details
            </Link>
            <button type="button" className={propertyCtaPrimary} onClick={handleContactClick} disabled={contactLoading}>
              {contactLoading ? "Sending..." : "Contact"}
            </button>
            <button
              type="button"
              disabled={saveLoading || !favoritesInitialized || propertyId == null || !isAuthed}
              title={saveTitle}
              onClick={handleSavePropertyClick}
              aria-pressed={saveSaved}
              className={`${propertyCtaSecondary} disabled:pointer-events-none disabled:opacity-60`}
            >
              {saveSaved ? "Saved" : "Save property"}
            </button>
          </div>
        ) : null}
        {contactMessage ? (
          <p
            className={`mt-2 text-[12px] font-medium ${
              contactMessage === "Inquiry sent." ? "text-emerald-700" : "text-[#EF4444]"
            }`}
          >
            {contactMessage}
          </p>
        ) : null}
        {saveError ? (
          <p className="mt-2 text-[12px] font-medium text-[#EF4444]">{saveError}</p>
        ) : null}
      </div>
      </article>
    </>
  );
}
