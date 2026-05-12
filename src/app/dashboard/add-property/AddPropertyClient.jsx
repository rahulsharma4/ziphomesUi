"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiGet, apiPost } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";
import IndianCityTextInput from "@/features/dashboard/components/IndianCityTextInput";

const PropertyLocationMapPicker = dynamic(
  () => import("@/features/listings/components/PropertyLocationMapPicker"),
  { ssr: false },
);

function normalizeRole(role) {
  const r = String(role ?? "").trim().toLowerCase();
  return r === "admin" || r === "seller" || r === "user" ? r : "";
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function withRetry(fn, { retries = 2, baseDelayMs = 450 } = {}) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastErr = err;
      if (attempt >= retries) break;
      const name = String(err?.name ?? "");
      // Retry only for network-ish failures (connection refused, offline, etc.)
      if (name === "AbortError") throw err;
      await sleep(baseDelayMs * (attempt + 1));
    }
  }
  throw lastErr;
}

function parseBhk(raw) {
  const v = String(raw ?? "").trim();
  if (!v) return "";
  if (v === "4+") return 4;
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : v;
}

function parseNumberLike(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return "";
  const cleaned = s.replace(/,/g, "");
  const n = Number(cleaned);
  if (Number.isFinite(n)) return n;
  const digits = cleaned.replace(/[^0-9.]/g, "");
  const n2 = Number(digits);
  return Number.isFinite(n2) ? n2 : s;
}

function normalizePhone(raw) {
  const digits = String(raw ?? "").replace(/[^0-9]/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length > 10) return digits.slice(-10);
  return digits;
}

function normalizeBackendType(raw) {
  const t = String(raw ?? "").trim().toLowerCase();
  if (!t) return "";
  return t;
}

function validateImageFile(file) {
  if (!file) return { ok: false, message: "Invalid file" };
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return { ok: false, message: "Only JPEG, PNG, WebP, or GIF images are allowed" };
  }
  if (typeof file.size === "number" && file.size > MAX_IMAGE_BYTES) {
    return { ok: false, message: "Each image must be at most 5MB" };
  }
  return { ok: true };
}

export default function AddPropertyClient({ propertyCtaPrimary }) {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();
  const [pending, setPending] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  const [uploadTotal, setUploadTotal] = useState(0);
  const [uploadDone, setUploadDone] = useState(0);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const fileInputRef = useRef(null);
  const formRef = useRef(null);
  const [pinLat, setPinLat] = useState("");
  const [pinLng, setPinLng] = useState("");

  const isBusy = pending || uploading;

  function getAddressHintsForMap() {
    const el = formRef.current;
    if (!el) return {};
    const fd = new FormData(el);
    return {
      locality: String(fd.get("locality") ?? ""),
      city: String(fd.get("city") ?? ""),
      landmark: String(fd.get("landmark") ?? ""),
    };
  }

  useEffect(() => {
    // Create preview URLs for the currently selected files.
    const urls = selectedFiles.map((f) => URL.createObjectURL(f));
    setPreviewUrls(urls);
    return () => {
      for (const u of urls) {
        try {
          URL.revokeObjectURL(u);
        } catch {}
      }
    };
  }, [selectedFiles]);

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      const loc = typeof window !== "undefined" ? window.location : null;
      const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "";
      router.replace(buildLoginUrl({ next }));
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    // Role check: seller only
    apiGet("/api/profile", { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        const role = normalizeRole(data?.user?.role);
        if (role !== "seller") router.replace("/dashboard");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [hydrated, isAuthenticated, router]);

  async function onSubmit(e) {
    e.preventDefault();

    if (selectedFiles.length > 20) {
      setError("Maximum 20 images allowed");
      return;
    }

    setPending(true);
    setUploading(false);
    setSuccess(false);
    setError("");
    setWarning("");
    setUploadTotal(0);
    setUploadDone(0);

    const fd = new FormData(e.currentTarget);
    const title = String(fd.get("title") ?? "").trim();
    const description = String(fd.get("description") ?? "").trim();
    const payload = {
      title,
      description,
      price: parseNumberLike(fd.get("price")),
      city: String(fd.get("city") ?? "").trim(),
      locality: String(fd.get("locality") ?? "").trim(),
      type: normalizeBackendType(fd.get("propertyType")),
      bhk: parseBhk(fd.get("bhk")),
      area: parseNumberLike(fd.get("area")),
      area_unit: String(fd.get("areaUnit") ?? "sqft").trim().toLowerCase(),
      floor_label: String(fd.get("floor") ?? "").trim() || null,
      furnishing: String(fd.get("furnishing") ?? "").trim().toLowerCase() || null,
      bathrooms: String(fd.get("bathrooms") ?? "").trim() || null,
      balconies: String(fd.get("balconies") ?? "").trim() || null,
      parking: String(fd.get("parking") ?? "").trim() || null,
      facing: String(fd.get("facing") ?? "").trim().toLowerCase() || null,
      property_age_years: String(fd.get("propertyAgeYears") ?? "").trim() || null,
      floor_number: String(fd.get("floorNumber") ?? "").trim() || null,
      total_floors: String(fd.get("totalFloors") ?? "").trim() || null,
      latitude: String(fd.get("latitude") ?? "").trim() || null,
      longitude: String(fd.get("longitude") ?? "").trim() || null,
      landmark: String(fd.get("landmark") ?? "").trim() || null,
      society_name: String(fd.get("societyName") ?? "").trim() || null,
      project_name: String(fd.get("projectName") ?? "").trim() || null,
      rera_id: String(fd.get("reraId") ?? "").trim() || null,
      amenities: [
        fd.get("amenity-parking") ? "parking" : null,
        fd.get("amenity-lift") ? "lift" : null,
        fd.get("amenity-security") ? "security" : null,
        fd.get("amenity-power") ? "power_backup" : null,
      ].filter(Boolean),
      listing_type: String(fd.get("listingType") ?? "sale").trim().toLowerCase(),
      contact_name: String(fd.get("contactName") ?? "").trim(),
      contact_phone: normalizePhone(fd.get("contactPhone")),
    };

    try {
      const created = await apiPost("/api/properties", payload);
      const propertyId = created && created.id != null ? Number(created.id) : null;
      if (!Number.isFinite(propertyId) || propertyId < 1) {
        throw new Error("Could not create property");
      }

      if (selectedFiles.length > 0) {
        setUploading(true);
        const validFiles = [];
        const invalidMessages = [];
        for (const file of selectedFiles) {
          const v = validateImageFile(file);
          if (v.ok) {
            validFiles.push(file);
          } else {
            invalidMessages.push(v.message);
          }
        }
        if (invalidMessages.length > 0) {
          setError(invalidMessages[0]);
        }
        setUploadTotal(validFiles.length);
        setUploadDone(0);

        // Prefer batch upload for realism + fewer request failures.
        // Fall back to per-file upload if batch endpoint fails.
        let failedCount = 0;
        let firstUploadError = "";
        const batchFd = new FormData();
        for (const f of validFiles) batchFd.append("images", f);

        const markAllDone = () => {
          setUploadDone(validFiles.length);
        };

        try {
          await withRetry(() => apiPost(`/api/properties/${propertyId}/images/batch`, batchFd), {
            retries: 1,
            baseDelayMs: 550,
          });
          markAllDone();
        } catch (batchErr) {
          if (batchErr && batchErr.name === "AbortError") {
            setError("Session expired. Please log in again and retry image upload.");
          } else {
            // Fallback: upload one-by-one so partial success is still possible.
            failedCount = 0;
            firstUploadError = "";
            setWarning("Batch upload failed; retrying images one-by-one.");
            for (const file of validFiles) {
              try {
                const imgFd = new FormData();
                imgFd.append("image", file);
                await withRetry(() => apiPost(`/api/properties/${propertyId}/images`, imgFd), {
                  retries: 2,
                  baseDelayMs: 550,
                });
                setUploadDone((n) => n + 1);
              } catch (err2) {
                if (err2 && err2.name === "AbortError") {
                  setError("Session expired. Please log in again and retry image upload.");
                  break;
                }
                failedCount += 1;
                if (!firstUploadError) firstUploadError = getErrorMessage(err2);
                setUploadDone((n) => n + 1);
              }
            }
            if (failedCount > 0) {
              setWarning(
                firstUploadError
                  ? `Some images failed to upload: ${firstUploadError}`
                  : "Some images failed to upload",
              );
            }
          }
        }
      }

      setSuccess(true);
      router.push("/dashboard");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUploading(false);
      setPending(false);
    }
  }

  return (
    <div className="space-y-8 pb-8">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Add Property</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">Fill in the sections below.</p>
      </div>

      <form ref={formRef} className="space-y-8" noValidate onSubmit={onSubmit}>
        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/4 sm:p-8">
          <h2 className="text-[16px] font-bold text-[#111827]">Basic details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Property title</span>
              <input
                type="text"
                name="title"
                placeholder="e.g. 3 BHK sea-facing apartment"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Description</span>
              <textarea
                name="description"
                rows={4}
                placeholder="Add details about the property"
                defaultValue=""
                className="w-full resize-none rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-2.5 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Listing type</span>
              <select
                name="listingType"
                defaultValue="sale"
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[14px] font-semibold text-[#374151] outline-none focus:border-[#216BFF]/45"
              >
                <option value="sale">Sale</option>
                <option value="rent">Rent</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Property type</span>
              <select
                name="propertyType"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[14px] font-semibold text-[#374151] outline-none focus:border-[#216BFF]/45"
              >
                <option value="">Select type</option>
                <option value="flat">Flat</option>
                <option value="house">House</option>
                <option value="villa">Villa</option>
                <option value="builder_floor">Builder floor</option>
                <option value="plot">Plot</option>
                <option value="pg">Room / PG</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">BHK</span>
              <select
                name="bhk"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[14px] font-semibold text-[#374151] outline-none focus:border-[#216BFF]/45"
              >
                <option value="">Select BHK</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4+">4+</option>
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Price (₹)</span>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]">₹</span>
                <input
                  type="text"
                  name="price"
                  placeholder="e.g. 1.2 Cr or 85 L"
                  defaultValue=""
                  className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] py-2 pl-8 pr-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
                />
              </div>
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/4 sm:p-8">
          <h2 className="text-[16px] font-bold text-[#111827]">Location</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">City</span>
              <IndianCityTextInput
                name="city"
                defaultValue=""
                placeholder="Any city in India — or click ▾ for suggestions"
              />
              <p className="mt-1.5 text-[12px] leading-snug text-[#94A3B8]">
                Click the arrow for a city list; you can still type any city not shown.
              </p>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Locality</span>
              <input
                type="text"
                name="locality"
                placeholder="e.g. Andheri West, Whitefield"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/4 sm:p-8">
          <h2 className="text-[16px] font-bold text-[#111827]">Property details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Area</span>
              <input
                type="text"
                name="area"
                placeholder="e.g. 1250"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Area unit</span>
              <select
                name="areaUnit"
                defaultValue="sqft"
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[14px] font-semibold text-[#374151] outline-none focus:border-[#216BFF]/45"
              >
                <option value="sqft">Sq ft</option>
                <option value="sqm">Sq m</option>
                <option value="sqyd">Sq yd</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Floor</span>
              <input
                type="text"
                name="floor"
                placeholder="e.g. 7 of 14"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block sm:col-span-3 lg:col-span-1">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Furnishing</span>
              <select
                name="furnishing"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[14px] font-semibold text-[#374151] outline-none focus:border-[#216BFF]/45"
              >
                <option value="">Select furnishing</option>
                <option value="furnished">Furnished</option>
                <option value="semi">Semi</option>
                <option value="unfurnished">Unfurnished</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Bathrooms</span>
              <input
                type="number"
                name="bathrooms"
                min="0"
                max="20"
                placeholder="e.g. 2"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Balconies</span>
              <input
                type="number"
                name="balconies"
                min="0"
                max="20"
                placeholder="e.g. 1"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Parking (slots)</span>
              <input
                type="number"
                name="parking"
                min="0"
                max="20"
                placeholder="e.g. 1"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>

            <label className="block sm:col-span-3 lg:col-span-1">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Facing</span>
              <select
                name="facing"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-[14px] font-semibold text-[#374151] outline-none focus:border-[#216BFF]/45"
              >
                <option value="">Select facing</option>
                <option value="north">North</option>
                <option value="south">South</option>
                <option value="east">East</option>
                <option value="west">West</option>
                <option value="north_east">North East</option>
                <option value="north_west">North West</option>
                <option value="south_east">South East</option>
                <option value="south_west">South West</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Property age (years)</span>
              <input
                type="number"
                name="propertyAgeYears"
                min="0"
                max="200"
                placeholder="e.g. 5"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Floor number</span>
              <input
                type="number"
                name="floorNumber"
                min="0"
                max="200"
                placeholder="e.g. 7"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Total floors</span>
              <input
                type="number"
                name="totalFloors"
                min="0"
                max="200"
                placeholder="e.g. 14"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/4 sm:p-8">
          <h2 className="text-[16px] font-bold text-[#111827]">Landmark & Project</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Landmark</span>
              <input
                type="text"
                name="landmark"
                placeholder="e.g. Near Metro Station"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Society / Building</span>
              <input
                type="text"
                name="societyName"
                placeholder="e.g. Palm Heights"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Project name</span>
              <input
                type="text"
                name="projectName"
                placeholder="e.g. Prestige Park"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">RERA ID (optional)</span>
              <input
                type="text"
                name="reraId"
                placeholder="e.g. PRM/KA/RERA/1251/310/PR/123456"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/4 sm:p-8">
          <h2 className="text-[16px] font-bold text-[#111827]">Exact location on map</h2>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Pin where the property is (buyers see this on the browse map). Optional but strongly recommended — search,
            drag the pin, or use your GPS.
          </p>
          <input type="hidden" name="latitude" value={pinLat} readOnly />
          <input type="hidden" name="longitude" value={pinLng} readOnly />
          <div className="mt-6">
            <PropertyLocationMapPicker
              latitude={pinLat}
              longitude={pinLng}
              onChange={({ latitude, longitude }) => {
                setPinLat(latitude);
                setPinLng(longitude);
              }}
              getAddressHints={getAddressHintsForMap}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/4 sm:p-8">
          <h2 className="text-[16px] font-bold text-[#111827]">Amenities</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { id: "amenity-parking", label: "Parking" },
              { id: "amenity-lift", label: "Lift" },
              { id: "amenity-security", label: "Security" },
              { id: "amenity-power", label: "Power Backup" },
            ].map((a, i) => (
              <label
                key={a.id}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#F1F5F9] bg-[#FAFBFC] px-4 py-3"
              >
                <input
                  id={a.id}
                  name={a.id}
                  type="checkbox"
                  defaultChecked={i % 2 === 0}
                  className="h-4 w-4 accent-[#216BFF]"
                />
                <span className="text-[14px] font-semibold text-[#374151]">{a.label}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/4 sm:p-8">
          <h2 className="text-[16px] font-bold text-[#111827]">Photos</h2>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Select up to 20 images. They will upload after you click <span className="font-semibold">Post Property</span>.
            Approved photos appear on public listing pages after admin review (you can still manage them under{" "}
            <span className="font-semibold">Edit property</span>).
          </p>
          {uploading && uploadTotal > 0 ? (
            <p className="mt-2 text-[13px] font-semibold text-[#216BFF]">
              Uploading images: {uploadDone}/{uploadTotal}
            </p>
          ) : null}
          <div className="mt-5 rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-14 text-center">
            <p className="text-[15px] font-semibold text-[#475569]">Drag &amp; drop images here</p>
            <p className="mt-1 text-[13px] text-[#94A3B8]">or click to browse</p>
            <input
              ref={fileInputRef}
              type="file"
              name="images"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e2) => {
                const files = Array.from(e2.target.files ?? []);
                setSelectedFiles(files);
              }}
            />
            <button
              type="button"
              disabled={isBusy}
              onClick={() => fileInputRef.current?.click()}
              className="mt-5 rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-[13px] font-bold text-[#216BFF] shadow-sm"
            >
              Choose files {selectedFiles.length ? `(${selectedFiles.length})` : ""}
            </button>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-md">
            {previewUrls.slice(0, 3).map((src, idx) => (
              <div
                key={src}
                className="relative aspect-4/3 overflow-hidden rounded-xl border border-[#E8ECF2] bg-[#EEF1F5]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`Selected image ${idx + 1}`} className="h-full w-full object-cover" />
              </div>
            ))}
            {previewUrls.length === 0 ? (
              <>
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="flex aspect-4/3 flex-col items-center justify-center rounded-xl border border-[#E8ECF2] bg-[#EEF1F5] text-[11px] font-semibold text-[#94A3B8]"
                  >
                    Preview {n}
                  </div>
                ))}
              </>
            ) : null}
          </div>
        </section>

        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/4 sm:p-8">
          <h2 className="text-[16px] font-bold text-[#111827]">Contact details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Name</span>
              <input
                type="text"
                name="contactName"
                placeholder="Your full name"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Phone</span>
              <input
                type="tel"
                name="contactPhone"
                placeholder="+91 98765 43210"
                defaultValue=""
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:w-auto">
            <button
              type="submit"
              disabled={isBusy}
              className={`${propertyCtaPrimary} min-h-[48px] w-full flex-none px-8 py-3 text-[15px] disabled:pointer-events-none disabled:opacity-60 sm:w-auto`}
            >
              Post Property
            </button>
            {success ? (
              <p className="mt-2 text-[13px] font-medium text-emerald-700">Property posted successfully</p>
            ) : null}
            {uploading ? (
              <p className="mt-2 text-[13px] font-medium text-[#64748B]">Processing...</p>
            ) : null}
            {error ? (
              <p className="mt-2 text-[13px] font-medium text-[#EF4444]">{error}</p>
            ) : null}
            {warning ? (
              <p className="mt-2 text-[13px] font-medium text-yellow-700">{warning}</p>
            ) : null}
          </div>
          <p className="text-[12px] text-[#94A3B8]">
            Listings and photos are reviewed by an admin: the listing must be approved and each image approved before it shows publicly.
          </p>
        </div>
      </form>
    </div>
  );
}

