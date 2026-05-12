"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiDelete, apiGet, apiPut } from "@/lib/api";
import { propertyCtaPrimary } from "@/features/ui/propertyCtaStyles";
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

function bhkToFormValue(bhk) {
  const n = Number(bhk);
  if (!Number.isFinite(n) || n < 1) return "";
  if (n >= 4) return "4+";
  return String(n);
}

export default function EditPropertyClient() {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();
  const params = useParams();
  const idRaw = params?.id != null ? String(params.id) : "";
  const propertyId = useMemo(() => {
    const n = parseInt(idRaw, 10);
    return Number.isFinite(n) && n >= 1 ? n : null;
  }, [idRaw]);

  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [property, setProperty] = useState(null);

  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [images, setImages] = useState([]);
  const [imagesStatus, setImagesStatus] = useState("idle"); // idle | loading | success | error
  const [imagesError, setImagesError] = useState("");
  const [imageActionPending, setImageActionPending] = useState(null); // "cover:<id>" | "delete:<id>" | null
  const [pinLat, setPinLat] = useState("");
  const [pinLng, setPinLng] = useState("");

  const formKey = propertyId != null && property ? `${propertyId}-${property.updated_at ?? ""}` : "empty";
  const formRef = useRef(null);

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      const loc = typeof window !== "undefined" ? window.location : null;
      const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "";
      router.replace(buildLoginUrl({ next }));
      return;
    }

    if (propertyId == null) {
      setStatus("error");
      setErrorMessage("Invalid property id");
      setProperty(null);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");
    setProperty(null);

    apiGet("/api/profile", { signal: controller.signal })
      .then((profile) => {
        if (cancelled) return null;
        const role = normalizeRole(profile?.user?.role);
        if (role !== "seller") {
          router.replace("/dashboard");
          return null;
        }
        return apiGet(`/api/my-properties?page=1&limit=50`, { signal: controller.signal });
      })
      .then(async (data) => {
        if (cancelled || !data) return;
        const firstRows = Array.isArray(data.properties) ? data.properties : [];
        const tp = Number(data.totalPages) || 1;
        let found = firstRows.find((p) => Number(p.id) === Number(propertyId)) ?? null;
        if (found) {
          setProperty(found);
          setStatus("success");
          return;
        }
        const totalPages = Number.isFinite(tp) && tp >= 1 ? tp : 1;
        for (let page = 2; page <= totalPages; page += 1) {
          if (cancelled) return;
          const next = await apiGet(`/api/my-properties?page=${page}&limit=50`, { signal: controller.signal });
          const rows = Array.isArray(next.properties) ? next.properties : [];
          found = rows.find((p) => Number(p.id) === Number(propertyId)) ?? null;
          if (found) break;
        }
        if (!found) {
          setStatus("error");
          setErrorMessage("Property not found");
          setProperty(null);
          return;
        }
        setProperty(found);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setStatus("error");
        setErrorMessage(getErrorMessage(err));
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [propertyId, router, hydrated, isAuthenticated]);

  useEffect(() => {
    if (status !== "success" || propertyId == null) return;
    let cancelled = false;
    const controller = new AbortController();

    setImagesStatus("loading");
    setImagesError("");
    apiGet(`/api/properties/${propertyId}/images`, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        const rows = Array.isArray(data?.images) ? data.images : [];
        setImages(rows);
        setImagesStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setImages([]);
        setImagesStatus("error");
        setImagesError(getErrorMessage(err));
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [status, propertyId]);

  useEffect(() => {
    if (!property) return;
    const lat = property.latitude != null && property.latitude !== "" ? String(property.latitude).trim() : "";
    const lng = property.longitude != null && property.longitude !== "" ? String(property.longitude).trim() : "";
    setPinLat(lat);
    setPinLng(lng);
  }, [property]);

  function getAddressHintsForMap() {
    const el = formRef.current;
    if (!el) return {};
    const fd = new FormData(el);
    return {
      locality: String(fd.get("locality") ?? ""),
      city: String(fd.get("city") ?? ""),
    };
  }

  async function refreshImages() {
    if (propertyId == null) return;
    setImagesStatus("loading");
    setImagesError("");
    try {
      const data = await apiGet(`/api/properties/${propertyId}/images`);
      const rows = Array.isArray(data?.images) ? data.images : [];
      setImages(rows);
      setImagesStatus("success");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      setImages([]);
      setImagesStatus("error");
      setImagesError(getErrorMessage(err));
    }
  }

  async function onSetCover(imageId) {
    if (propertyId == null) return;
    setImageActionPending(`cover:${imageId}`);
    try {
      await apiPut(`/api/properties/${propertyId}/images/${imageId}/cover`, {});
      setImages((prev) =>
        prev.map((img) => ({ ...img, is_cover: Number(img.id) === Number(imageId) ? 1 : 0 })),
      );
    } catch (err) {
      setImagesError(getErrorMessage(err));
      setImagesStatus("error");
    } finally {
      setImageActionPending(null);
    }
  }

  async function onDeleteImage(imageId) {
    if (propertyId == null) return;
    setImageActionPending(`delete:${imageId}`);
    try {
      await apiDelete(`/api/properties/${propertyId}/images/${imageId}`);
      await refreshImages(); // ensures cover is correct if cover got deleted
    } catch (err) {
      setImagesError(getErrorMessage(err));
      setImagesStatus("error");
    } finally {
      setImageActionPending(null);
    }
  }

  async function onMoveImage(imageId, direction) {
    if (propertyId == null) return;
    const dir = direction === "left" || direction === "right" ? direction : "";
    if (!dir) return;
    setImageActionPending(`move:${dir}:${imageId}`);
    try {
      await apiPut(`/api/properties/${propertyId}/images/${imageId}/move`, { direction: dir });
      await refreshImages();
    } catch (err) {
      setImagesError(getErrorMessage(err));
      setImagesStatus("error");
    } finally {
      setImageActionPending(null);
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (propertyId == null) return;
    setPending(true);
    setSuccess(false);
    setSubmitError("");

    const fd = new FormData(e.currentTarget);
    const payload = {
      title: String(fd.get("title") ?? "").trim(),
      price: parseNumberLike(fd.get("price")),
      city: String(fd.get("city") ?? "").trim(),
      locality: String(fd.get("locality") ?? "").trim(),
      latitude: pinLat.trim(),
      longitude: pinLng.trim(),
    };

    try {
      await apiPut(`/api/properties/${propertyId}`, payload);
      setSuccess(true);
    } catch (err) {
      setSubmitError(getErrorMessage(err));
    } finally {
      setPending(false);
    }
  }

  if (status === "loading") {
    return <p className="text-[14px] font-medium text-[#64748B]">Fetching data...</p>;
  }

  if (status === "error" || !property) {
    return <p className="text-[14px] font-medium text-[#EF4444]">{errorMessage || "Failed to load"}</p>;
  }

  return (
    <div className="space-y-8 pb-8">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">Edit Property</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">
          Update listing details — title, price, location text, and the map pin buyers see when browsing.
        </p>
      </div>

      <form ref={formRef} key={formKey} className="space-y-8" noValidate onSubmit={onSubmit}>
        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/4 sm:p-8">
          <h2 className="text-[16px] font-bold text-[#111827]">Basic details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Property title</span>
              <input
                type="text"
                name="title"
                placeholder="e.g. 3 BHK sea-facing apartment"
                defaultValue={property.title ?? ""}
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Price (₹)</span>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]">₹</span>
                <input
                  type="text"
                  name="price"
                  placeholder="e.g. 1.2 Cr or 85 L"
                  defaultValue={property.price ?? ""}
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
                defaultValue={property.city ?? ""}
                placeholder="Any city in India — or click ▾ for suggestions"
              />
              <p className="mt-1.5 text-[12px] leading-snug text-[#94A3B8]">
                Click the arrow for suggestions; type freely for any city.
              </p>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#475569]">Locality</span>
              <input
                type="text"
                name="locality"
                placeholder="e.g. Andheri West, Whitefield"
                defaultValue={property.locality ?? ""}
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
              />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/4 sm:p-8">
          <h2 className="text-[16px] font-bold text-[#111827]">Exact location on map</h2>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Place or drag the pin like on major portals — search, use locality/city, or GPS. Saves with{" "}
            <span className="font-semibold text-[#374151]">Save changes</span> below.
          </p>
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
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[16px] font-bold text-[#111827]">Photos</h2>
              <p className="mt-1 text-[13px] text-[#64748B]">Set cover image or delete photos for this listing.</p>
            </div>
            <button
              type="button"
              onClick={refreshImages}
              disabled={imagesStatus === "loading" || imageActionPending != null}
              className="text-left text-[12px] font-semibold text-[#216BFF] disabled:opacity-60 sm:text-right"
            >
              Refresh
            </button>
          </div>

          {imagesStatus === "loading" ? (
            <p className="mt-4 text-[13px] font-medium text-[#64748B]">Loading photos...</p>
          ) : null}
          {imagesStatus === "error" ? (
            <p className="mt-4 text-[13px] font-medium text-[#EF4444]">{imagesError || "Failed to load photos"}</p>
          ) : null}
          {imagesStatus === "success" && images.length === 0 ? (
            <p className="mt-4 text-[13px] font-medium text-[#64748B]">No photos uploaded yet.</p>
          ) : null}

          {imagesStatus === "success" && images.length > 0 ? (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((img, index) => {
                const isCover = Number(img.is_cover) === 1;
                const isPendingCover = imageActionPending === `cover:${img.id}`;
                const isPendingDelete = imageActionPending === `delete:${img.id}`;
                const isPendingMoveLeft = imageActionPending === `move:left:${img.id}`;
                const isPendingMoveRight = imageActionPending === `move:right:${img.id}`;
                const canMoveLeft = index > 0;
                const canMoveRight = index < images.length - 1;
                const modStatus = String(img.moderation_status ?? "").trim().toLowerCase();
                const badge =
                  modStatus === "approved"
                    ? { label: "Approved", cls: "bg-emerald-600 text-white" }
                    : modStatus === "rejected"
                      ? { label: "Rejected", cls: "bg-rose-600 text-white" }
                      : { label: "Pending review", cls: "bg-amber-500 text-white" };
                return (
                  <div
                    key={img.id}
                    className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white shadow-sm"
                  >
                    <div className="relative aspect-4/3 w-full bg-[#F8FAFC]">
                      <img
                        src={img.image_url}
                        alt="Property"
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      {isCover ? (
                        <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white">
                          Cover
                        </span>
                      ) : null}
                      <span
                        className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${badge.cls}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold text-[#64748B]">Image #{img.id}</span>
                        <span className="text-[11px] font-semibold text-[#94A3B8]">Order {img.sort_order ?? 0}</span>
                      </div>
                      {modStatus === "rejected" && img.moderation_reason ? (
                        <div className="rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-[12px] font-medium text-rose-800">
                          Reason: {String(img.moderation_reason)}
                        </div>
                      ) : null}
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => onMoveImage(img.id, "left")}
                          disabled={!canMoveLeft || imageActionPending != null}
                          className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-[12px] font-semibold text-[#374151] disabled:opacity-60"
                        >
                          {isPendingMoveLeft ? "Moving..." : "Move left"}
                        </button>
                        <button
                          type="button"
                          onClick={() => onMoveImage(img.id, "right")}
                          disabled={!canMoveRight || imageActionPending != null}
                          className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-[12px] font-semibold text-[#374151] disabled:opacity-60"
                        >
                          {isPendingMoveRight ? "Moving..." : "Move right"}
                        </button>
                        <button
                          type="button"
                          onClick={() => onSetCover(img.id)}
                          disabled={isCover || imageActionPending != null}
                          className="rounded-xl border border-[#D6E4FF] bg-[#EFF6FF] px-3 py-2 text-[12px] font-semibold text-[#1D4ED8] disabled:opacity-60"
                        >
                          {isPendingCover ? "Setting..." : isCover ? "Cover" : "Set cover"}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteImage(img.id)}
                          disabled={imageActionPending != null}
                          className="rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] px-3 py-2 text-[12px] font-semibold text-[#B91C1C] disabled:opacity-60"
                        >
                          {isPendingDelete ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:w-auto">
            <button
              type="submit"
              disabled={pending}
              className={`${propertyCtaPrimary} min-h-[48px] w-full flex-none px-8 py-3 text-[15px] disabled:pointer-events-none disabled:opacity-60 sm:w-auto`}
            >
              Save Changes
            </button>
            {success ? (
              <p className="mt-2 text-[13px] font-medium text-emerald-700">Changes saved successfully</p>
            ) : null}
            {submitError ? (
              <p className="mt-2 text-[13px] font-medium text-[#EF4444]">{submitError}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => router.push("/dashboard/my-properties")}
            className="text-left text-[12px] font-semibold text-[#64748B] hover:underline sm:text-right"
          >
            Back to My Properties
          </button>
        </div>
      </form>
    </div>
  );
}

