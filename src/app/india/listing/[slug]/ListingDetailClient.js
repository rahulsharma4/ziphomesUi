"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import ListingResultCard from "@/features/listings/components/ListingResultCard";
import { propertyCtaPrimary, propertyCtaSecondary } from "@/features/ui/propertyCtaStyles";
import { apiDelete, apiGet, apiPost, getBaseUrl } from "@/lib/api";
import { parseListingPropertyId } from "@/lib/favoritesHelpers";
import { getErrorMessage } from "@/lib/error";
import { useFavorites } from "@/features/favorites/FavoritesContext";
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

function formatPriceInr(price) {
  const n = Number(price);
  if (!Number.isFinite(n)) return "₹—";
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

function formatPropertyType(type) {
  if (type == null || String(type).trim() === "") return "—";
  const t = String(type);
  return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();
}

function initialsFromName(name) {
  if (name == null || String(name).trim() === "") return "ZA";
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ZA";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function mapPropertyToListingCard(p) {
  const bhk = p?.bhk != null ? Number(p.bhk) : 0;
  const unit = p?.area_unit ?? "sqft";
  const areaDisplay = p?.area != null && String(p.area).trim() !== "" ? `${Number(p.area)} ${unit}` : "—";
  const typeRaw = (p?.type && String(p.type)) || "flat";
  const propertyType = typeRaw.charAt(0).toUpperCase() + typeRaw.slice(1);

  const city = p?.city != null ? String(p.city) : "";
  const locality = p?.locality != null ? String(p.locality) : "";
  const district = city && locality ? `${city} · ${locality}` : [city, locality].filter(Boolean).join(" · ");
  const address = locality && city ? `${locality}, ${city}` : [locality, city].filter(Boolean).join(", ");

  return {
    id: p?.id,
    slug: p?.slug,
    title: p?.title ?? "Property",
    cardTitle: p?.title ?? "Property",
    priceDisplay: formatPriceInr(p?.price),
    city,
    locality,
    district,
    address,
    beds: bhk,
    bhkLabel: bhk ? `${bhk} BHK` : "—",
    sqft: areaDisplay,
    areaDisplay,
    propertyType,
    images: p?.cover_image ? [p.cover_image] : [],
    badges: [],
    agent: { name: "Listed on Ziphomz", initials: "Z" },
  };
}

export default function ListingDetailClient() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug != null ? String(params.slug) : "";
  const { hydrated, isAuthenticated } = useAuth();

  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [property, setProperty] = useState(null);
  const [imageRows, setImageRows] = useState([]);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState("");
  const [contactOpen, setContactOpen] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState("");
  const contactControllerRef = useRef(null);
  const saveControllerRef = useRef(null);
  const similarControllerRef = useRef(null);
  const [similarStatus, setSimilarStatus] = useState("idle");
  const [similarListings, setSimilarListings] = useState([]);
  const { favoriteIds, initialized: favoritesInitialized, addFavoriteId, removeFavoriteId } =
    useFavorites();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ziphomz.com";
  const canonicalUrl =
    slug && String(slug).trim()
      ? `${String(siteUrl).replace(/\/$/, "")}/india/listing/${encodeURIComponent(String(slug).trim())}`
      : String(siteUrl).replace(/\/$/, "");

  useEffect(() => {
    if (!slug) {
      setStatus("error");
      setErrorMessage("Missing listing URL.");
      setProperty(null);
      setImageRows([]);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");
    setProperty(null);
    setImageRows([]);

    apiGet(`/api/properties/${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        setProperty(data.property ?? null);
        setImageRows(Array.isArray(data.images) ? data.images : []);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setProperty(null);
        setImageRows([]);
        setErrorMessage(getErrorMessage(err));
        setStatus("error");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [slug]);

  // Track "recently viewed" for authenticated users (best-effort).
  useEffect(() => {
    if (!property) return;
    const pid = parseListingPropertyId(property.id);
    if (pid == null) return;
    if (!hydrated || !isAuthenticated) return;
    apiPost("/api/activity/recently-viewed", { property_id: pid }).catch(() => {});
  }, [property, hydrated, isAuthenticated]);

  useEffect(() => {
    setContactSuccess(false);
    setContactError("");
  }, [slug]);

  useEffect(() => {
    setSaveError("");
  }, [slug]);

  useEffect(() => {
    return () => {
      if (contactControllerRef.current) contactControllerRef.current.abort();
      if (saveControllerRef.current) saveControllerRef.current.abort();
      if (similarControllerRef.current) similarControllerRef.current.abort();
    };
  }, []);

  useEffect(() => {
    if (!property) return;
    const listingType = property?.listing_type === "rent" ? "rent" : "sale";
    const city = property?.city != null ? String(property.city).trim() : "";
    const locality = property?.locality != null ? String(property.locality).trim() : "";
    const excludeId = property?.id;

    if (similarControllerRef.current) similarControllerRef.current.abort();
    similarControllerRef.current = new AbortController();
    const signal = similarControllerRef.current.signal;

    setSimilarStatus("loading");
    setSimilarListings([]);

    const p = new URLSearchParams();
    p.set("page", "1");
    p.set("limit", "8");
    p.set("listing_type", listingType);
    p.set("sort", "newest");
    if (city) p.set("city", city);
    if (locality) p.set("locality", locality);

    apiGet(`/api/properties?${p.toString()}`, { signal })
      .then((data) => {
        if (signal.aborted) return;
        const rows = Array.isArray(data?.properties) ? data.properties : [];
        const mapped = rows
          .filter((x) => (excludeId == null ? true : x?.id !== excludeId))
          .slice(0, 4)
          .map(mapPropertyToListingCard);
        setSimilarListings(mapped);
        setSimilarStatus("success");
      })
      .catch((err) => {
        if (err && err.name === "AbortError") return;
        if (signal.aborted) return;
        setSimilarListings([]);
        setSimilarStatus("error");
      });
  }, [property]);

  function redirectToLogin() {
    if (!hydrated) return;
    const loc = typeof window !== "undefined" ? window.location : null;
    const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "";
    router.replace(buildLoginUrl({ next }));
  }

  async function handleSavePropertyClick() {
    const pid = property ? parseListingPropertyId(property.id) : null;
    if (saveLoading || !property || pid == null) return;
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
      const isSaved = favoriteIds.has(pid);
      if (isSaved) {
        await apiDelete(`/api/favorites/${pid}`, { signal });
        removeFavoriteId(pid);
      } else {
        await apiPost("/api/favorites", { property_id: pid }, { signal });
        addFavoriteId(pid);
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

  async function handleContactClick() {
    if (contactLoading || !property) return;
    if (!isAuthenticated) {
      redirectToLogin();
      return;
    }
    setContactError("");
    setContactSuccess(false);
    setContactOpen(true);
  }

  async function submitContact(message) {
    if (contactLoading || !property) return;
    if (contactControllerRef.current) contactControllerRef.current.abort();
    contactControllerRef.current = new AbortController();
    const signal = contactControllerRef.current.signal;
    setContactLoading(true);
    setContactSuccess(false);
    setContactError("");
    try {
      await apiPost(
        "/api/inquiries",
        {
          property_id: property.id,
          message: String(message || ""),
        },
        { signal },
      );
      if (signal && signal.aborted) return;
      setContactSuccess(true);
      setContactOpen(false);
    } catch (err) {
      if (err && err.name === "AbortError") return;
      if (signal && signal.aborted) return;
      setContactError(getErrorMessage(err));
    } finally {
      if (signal && signal.aborted) return;
      setContactLoading(false);
    }
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#F4F6F9]">
        <HomeHeader />
        <main className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-center text-[15px] font-medium text-[#64748B]">Fetching data...</p>
        </main>
        <HomeFooter />
      </div>
    );
  }

  if (status === "error" || !property) {
    return (
      <div className="min-h-screen bg-[#F4F6F9]">
        <HomeHeader />
        <main className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-center text-[15px] font-medium text-[#EF4444]">
            {errorMessage || "Could not load this listing."}
          </p>
          <p className="mt-2 text-center text-[14px] text-[#64748B]">
            <Link href="/india/sale" className="font-bold text-[#216BFF] hover:underline">
              Back to sale listings
            </Link>
          </p>
        </main>
        <HomeFooter />
      </div>
    );
  }

  const backHref = property.listing_type === "rent" ? "/india/rent" : "/india/sale";
  const buyOrRent = property.listing_type === "rent" ? "Rent" : "Buy";
  const city = property.city ?? "";
  const locality = property.locality ?? "";
  const headline = property.title ?? "";
  const priceDisplay = formatPriceInr(property.price);
  const galleryImages = imageRows
    .map((row) => resolveImageUrl(row && row.image_url))
    .filter(Boolean);
  const coverFallback = resolveImageUrl(property?.cover_image);
  const allImages = galleryImages.length > 0 ? galleryImages : coverFallback ? [coverFallback] : [];
  const mainImage = allImages[0];
  const thumbImages = allImages.slice(0, 5);
  const bhkLabel =
    property.bhk != null && Number.isFinite(Number(property.bhk)) && Number(property.bhk) > 0
      ? `${Number(property.bhk)} BHK`
      : "—";
  const areaUnit = property.area_unit != null ? String(property.area_unit) : "";
  const areaDisplay =
    property.area != null && String(property.area).trim() !== ""
      ? `${property.area} ${areaUnit}`.trim()
      : "—";
  const propertyType = formatPropertyType(property.type);
  const descriptionText = property.description != null ? String(property.description).trim() : "";
  const agentName = property.contact_name != null ? String(property.contact_name).trim() : "Ziphomz Agent";
  const agentInitials = initialsFromName(property.contact_name);
  const propertyId = parseListingPropertyId(property.id);
  const floorLabel = property?.floor_label ? String(property.floor_label).trim() : "";
  const furnishingLabel = property?.furnishing ? String(property.furnishing).trim() : "";
  const bathroomsLabel =
    property?.bathrooms != null && String(property.bathrooms).trim() !== "" ? String(property.bathrooms) : "";
  const balconiesLabel =
    property?.balconies != null && String(property.balconies).trim() !== "" ? String(property.balconies) : "";
  const parkingLabel =
    property?.parking != null && String(property.parking).trim() !== "" ? String(property.parking) : "";
  const facingLabel = property?.facing ? String(property.facing).replace(/_/g, " ") : "";
  const ageLabel =
    property?.property_age_years != null && String(property.property_age_years).trim() !== ""
      ? `${property.property_age_years} yrs`
      : "";
  const floorsLabel =
    property?.floor_number != null && property?.total_floors != null
      ? `${property.floor_number} / ${property.total_floors}`
      : property?.floor_number != null
        ? `${property.floor_number}`
        : "";
  const landmark = property?.landmark ? String(property.landmark).trim() : "";
  const society = property?.society_name ? String(property.society_name).trim() : "";
  const project = property?.project_name ? String(property.project_name).trim() : "";
  const rera = property?.rera_id ? String(property.rera_id).trim() : "";
  const saveSaved = propertyId != null ? favoriteIds.has(propertyId) : false;
  const isAuthed = hydrated && isAuthenticated;
  const contactDisabled = contactLoading;
  const saveDisabled = saveLoading || !favoritesInitialized || propertyId == null;
  const contactTitle = !isAuthed ? "Log in to contact the seller" : "";
  const saveTitle = !isAuthed
    ? "Log in to save this property"
    : !favoritesInitialized
      ? "Fetching your saved properties..."
      : "";

  return (
    <div className="min-h-screen bg-[#F4F6F9]">
      {status === "success" && property ? (
        <script
          type="application/ld+json"
          // JSON-LD must be a raw JSON string.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateListing",
              name: String(property?.title ?? "Property"),
              url: canonicalUrl,
              datePosted: property?.created_at ?? undefined,
              offers: {
                "@type": "Offer",
                price: property?.price ?? undefined,
                priceCurrency: "INR",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: property?.locality ?? undefined,
                addressRegion: property?.city ?? undefined,
                addressCountry: "IN",
              },
              image: property?.cover_image ? [property.cover_image] : undefined,
              floorSize:
                property?.area != null
                  ? {
                      "@type": "QuantitativeValue",
                      value: Number(property.area),
                      unitText: String(property?.area_unit ?? "sqft"),
                    }
                  : undefined,
              numberOfRooms: property?.bhk != null ? Number(property.bhk) : undefined,
            }),
          }}
        />
      ) : null}
      <HomeHeader />
      <ContactInquiryModal
        open={contactOpen}
        pending={contactLoading}
        error={contactError}
        title="Contact seller"
        onClose={() => setContactOpen(false)}
        onSend={submitContact}
      />
      <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <nav className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] font-medium text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="transition hover:text-[#216BFF] hover:underline">
            Home
          </Link>
          <span className="text-[#CBD5E1]">&gt;</span>
          <Link href={backHref} className="transition hover:text-[#216BFF] hover:underline">
            {buyOrRent}
          </Link>
          <span className="text-[#CBD5E1]">&gt;</span>
          <span className="text-[#374151]">{city || "India"}</span>
          <span className="text-[#CBD5E1]">&gt;</span>
          <span className="font-semibold text-[#111827]">{locality || "Locality"}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="min-w-0 space-y-6">
            <section className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white shadow-[0_8px_28px_rgba(15,23,42,0.07)] ring-1 ring-black/4 transition hover:shadow-[0_12px_36px_rgba(15,23,42,0.09)]">
              <div className="relative aspect-video w-full bg-[#EEF1F5] sm:aspect-21/9">
                {mainImage ? (
                  <Image
                    src={mainImage}
                    alt=""
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width:1024px) 100vw, 840px"
                  />
                ) : null}
              </div>
              {thumbImages.length > 1 ? (
                <div className="grid grid-cols-4 gap-2 border-t border-[#F1F5F9] p-3 sm:grid-cols-5 sm:p-4">
                  {thumbImages.map((src, idx) => (
                    <div
                      key={`${src}-${idx}`}
                      className={`relative aspect-4/3 overflow-hidden rounded-xl bg-[#EEF1F5] ring-2 ${
                        idx === 0 ? "ring-[#216BFF]" : "ring-transparent"
                      }`}
                    >
                      <Image src={src} alt="" fill className="object-cover" sizes="120px" />
                    </div>
                  ))}
                </div>
              ) : null}
            </section>

            <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm sm:p-8">
              <p className="text-[28px] font-extrabold leading-tight tracking-tight text-[#216BFF] sm:text-[32px]">
                {priceDisplay}
              </p>
              <h1 className="mt-3 text-[22px] font-bold leading-snug text-[#111827] sm:text-[26px]">{headline}</h1>
              <p className="mt-2 text-[15px] font-medium text-[#6B7280]">
                {city && locality ? `${city}, ${locality}` : [city, locality].filter(Boolean).join(", ")}
              </p>
            </section>

            <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-[12px] font-bold uppercase tracking-widest text-[#64748B]">Key details</h2>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { label: "BHK", value: bhkLabel },
                  { label: "Area", value: areaDisplay },
                  { label: "Property type", value: propertyType },
                  { label: "Floor", value: floorLabel || floorsLabel || "—" },
                  { label: "Total floors", value: property?.total_floors != null ? String(property.total_floors) : "—" },
                  { label: "Furnishing", value: furnishingLabel || "—" },
                  { label: "Bathrooms", value: bathroomsLabel || "—" },
                  { label: "Balconies", value: balconiesLabel || "—" },
                  { label: "Parking", value: parkingLabel || "—" },
                  { label: "Facing", value: facingLabel || "—" },
                  { label: "Age", value: ageLabel || "—" },
                  { label: "Landmark", value: landmark || "—" },
                  { label: "Society", value: society || "—" },
                  { label: "Project", value: project || "—" },
                  { label: "RERA", value: rera || "—" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl border border-[#F1F5F9] bg-[#FAFBFC] px-4 py-3.5"
                  >
                    <dt className="text-[11px] font-bold uppercase tracking-wide text-[#94A3B8]">{row.label}</dt>
                    <dd className="mt-1 text-[15px] font-semibold text-[#111827]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-[18px] font-bold text-[#111827]">Description</h2>
              <div className="mt-4 max-w-none text-[15px] leading-[1.75] text-[#475569]">
                <p>{descriptionText}</p>
              </div>
            </section>

            <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-[18px] font-bold text-[#111827]">Amenities</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {["Parking", "Lift", "Security", "Power backup"].map((a) => (
                  <li
                    key={a}
                    className="flex items-center gap-3 rounded-xl border border-[#F1F5F9] bg-[#FAFBFC] px-4 py-3 text-[14px] font-semibold text-[#374151]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#216BFF]">
                      ✓
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-[20px] font-bold text-[#111827]">Similar properties</h2>
                <Link href={backHref} className="text-[14px] font-bold text-[#216BFF] hover:underline">
                  View all →
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {similarStatus === "loading" ? (
                  <p className="text-[14px] font-medium text-[#6B7280]">Fetching data...</p>
                ) : null}
                {similarStatus !== "loading"
                  ? similarListings.map((item) => (
                      <ListingResultCard
                        key={item.id}
                        listing={item}
                        variant={property.listing_type === "rent" ? "rent" : "sale"}
                      />
                    ))
                  : null}
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.1)] ring-1 ring-black/4">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">Listed by</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[15px] font-extrabold text-[#216BFF] ring-2 ring-[#216BFF]/15">
                  {agentInitials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[17px] font-bold text-[#111827]">{agentName}</p>
                  <p className="text-[13px] text-[#64748B]">Verified listing partner</p>
                </div>
              </div>
              <p className="mt-5 text-[12px] font-semibold uppercase tracking-wide text-[#94A3B8]">Phone</p>
              <p className="mt-1 font-mono text-[16px] font-semibold tracking-wide text-[#111827]">
                +91 98XXX XXXXX
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  disabled={saveDisabled}
                  title={saveTitle}
                  onClick={handleSavePropertyClick}
                  aria-pressed={saveSaved}
                  className={`${propertyCtaSecondary} w-full flex-none py-3.5 text-[15px] disabled:pointer-events-none disabled:opacity-60`}
                >
                  {saveSaved ? "Saved" : "Save property"}
                </button>
                <button
                  type="button"
                  disabled={contactDisabled}
                  title={contactTitle}
                  onClick={handleContactClick}
                  className={`${propertyCtaPrimary} w-full flex-none py-3.5 text-[15px] disabled:pointer-events-none disabled:opacity-60`}
                >
                  {contactLoading ? "Contacting..." : "Contact Now"}
                </button>
                <button
                  type="button"
                  disabled
                  title="Coming soon"
                  className={`${propertyCtaSecondary} w-full flex-none py-3.5 text-[15px] disabled:pointer-events-none disabled:opacity-60`}
                >
                  Request Callback
                </button>
              </div>
              {contactSuccess ? (
                <p className="mt-3 text-center text-[13px] font-medium text-emerald-700">Inquiry sent successfully</p>
              ) : null}
              {contactError ? (
                <p className="mt-3 text-center text-[13px] font-medium text-[#EF4444]">{contactError}</p>
              ) : null}
              {saveError ? (
                <p className="mt-3 text-center text-[13px] font-medium text-[#EF4444]">{saveError}</p>
              ) : null}
              <p className="mt-4 text-center text-[12px] leading-relaxed text-[#94A3B8]">
                Responses are indicative only. No payment or booking is processed on this preview UI.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm">
              <h3 className="text-[15px] font-bold text-[#111827]">Location</h3>
              <div className="mt-3 overflow-hidden rounded-xl border border-[#E8ECF2] bg-linear-to-br from-[#F8FAFC] to-[#EFF6FF] p-10 text-center text-[13px] font-medium text-[#64748B]">
                Map preview
              </div>
              <Link
                href="/india/explore/neighbourhoods"
                className="mt-4 inline-block text-[13px] font-bold text-[#216BFF] hover:underline"
              >
                Explore nearby localities →
              </Link>
            </div>
          </aside>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
