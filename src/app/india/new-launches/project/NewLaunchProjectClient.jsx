"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { apiGet, apiPost } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import NewLaunchEnquiryModal from "@/features/newLaunches/NewLaunchEnquiryModal";

function formatPriceInr(n) {
  const x = Number(n);
  if (!Number.isFinite(x)) return "";
  if (x >= 1e7) return `₹${(x / 1e7).toFixed(2)} Cr`;
  if (x >= 1e5) return `₹${(x / 1e5).toFixed(2)} L`;
  return `₹${x.toLocaleString("en-IN")}`;
}

function priceLabel(p) {
  const explicit = String(p?.price_label ?? "").trim();
  if (explicit) return explicit;
  const min = formatPriceInr(p?.price_min);
  const max = formatPriceInr(p?.price_max);
  if (min && max) return `${min} - ${max}`;
  if (min) return `From ${min}`;
  if (max) return `Up to ${max}`;
  return "Price on request";
}

export default function NewLaunchProjectClient() {
  const [slug, setSlug] = useState("");
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [project, setProject] = useState(null);
  const controllerRef = useRef(null);
  const [enquireOpen, setEnquireOpen] = useState(false);
  const [enquireStatus, setEnquireStatus] = useState("idle");
  const [enquireError, setEnquireError] = useState("");

  useEffect(() => {
    // Export-safe slug read (no useSearchParams / suspense issues)
    try {
      const qs = new URLSearchParams(window.location.search);
      setSlug(String(qs.get("slug") ?? "").trim());
    } catch {
      setSlug("");
    }
  }, []);

  useEffect(() => {
    if (!slug) {
      setStatus("error");
      setErrorMessage("Missing slug");
      setProject(null);
      return;
    }

    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus("loading");
    setErrorMessage("");
    setProject(null);

    apiGet(`/api/new-launches/${encodeURIComponent(String(slug))}`, { signal: controller.signal })
      .then((r) => {
        const p = r?.project ?? null;
        if (!p) {
          setStatus("error");
          setErrorMessage("Project not found");
          return;
        }
        setProject(p);
        setStatus("ready");
      })
      .catch((err) => {
        if (err && err.name === "AbortError") return;
        setStatus("error");
        setErrorMessage(getErrorMessage(err));
      });

    return () => controller.abort();
  }, [slug]);

  const district = useMemo(() => {
    if (!project) return "";
    return String(project.district ?? project.locality ?? "").trim();
  }, [project]);

  if (status === "loading") {
    return <div className="mx-auto max-w-[900px] px-4 py-10 text-[14px] text-[#64748B]">Loading…</div>;
  }

  if (status === "error") {
    return (
      <div className="mx-auto max-w-[900px] px-4 py-10">
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-800">
          {errorMessage || "Could not load project"}
        </div>
        <Link className="mt-4 inline-flex text-[14px] font-bold text-[#216BFF] hover:underline" href="/india/new-launches">
          ← Back to New Launches
        </Link>
      </div>
    );
  }

  const img = String(project?.cover_image_url ?? "").trim();

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6 lg:px-8">
      <Link className="text-[14px] font-bold text-[#216BFF] hover:underline" href="/india/new-launches">
        ← Back to New Launches
      </Link>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EEF2F7]">
          {img ? (
            <Image src={img} alt="" fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[12px] font-semibold text-[#64748B]">
              No image
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
            {district ? `${district}, ` : ""}
            {project.city}
          </p>
          <h1 className="mt-2 text-[28px] font-extrabold tracking-tight text-[#0f294a]">{project.name}</h1>
          {project.developer ? <p className="mt-1 text-[14px] text-[#64748B]">by {project.developer}</p> : null}

          <p className="mt-5 text-[22px] font-extrabold text-[#216BFF]">{priceLabel(project)}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-[13px] text-[#334155]">
            <div className="rounded-xl bg-[#F8FAFC] p-3">
              <p className="text-[11px] font-bold uppercase text-[#64748B]">Possession</p>
              <p className="mt-1 font-semibold">{project.possession_year ? String(project.possession_year) : "—"}</p>
            </div>
            <div className="rounded-xl bg-[#F8FAFC] p-3">
              <p className="text-[11px] font-bold uppercase text-[#64748B]">Tenure</p>
              <p className="mt-1 font-semibold">{project.tenure ? String(project.tenure) : "—"}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.brochure_url ? (
              <a
                href={project.brochure_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#216BFF] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#1a5ae6]"
              >
                Open brochure
              </a>
            ) : (
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl bg-[#216BFF] px-5 py-2.5 text-[14px] font-bold text-white opacity-60"
                disabled
              >
                Brochure unavailable
              </button>
            )}
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-[#E91E8C] px-5 py-2.5 text-[14px] font-bold text-[#E91E8C]"
              onClick={() => {
                setEnquireError("");
                setEnquireStatus("idle");
                setEnquireOpen(true);
              }}
            >
              Enquire
            </button>
          </div>

          <p className="mt-4 text-[12px] text-[#94A3B8]">
            Your enquiry is sent to Admin (lead inbox) so it can be assigned / followed up.
          </p>
        </div>
      </div>

      <NewLaunchEnquiryModal
        open={enquireOpen}
        title={project?.name ? `Enquire: ${project.name}` : "Enquire"}
        pending={enquireStatus === "loading"}
        error={enquireError}
        onClose={() => {
          if (enquireStatus === "loading") return;
          setEnquireOpen(false);
        }}
        onSend={async (payload) => {
          if (!slug) return;
          setEnquireStatus("loading");
          setEnquireError("");
          try {
            await apiPost(`/api/new-launches/${encodeURIComponent(String(slug))}/enquire`, {
              name: String(payload?.name ?? "").trim() || undefined,
              email: String(payload?.email ?? "").trim() || undefined,
              phone: String(payload?.phone ?? "").trim() || undefined,
              message: String(payload?.message ?? "").trim() || undefined,
              channel: "web",
            });
            setEnquireStatus("success");
            setEnquireOpen(false);
          } catch (err) {
            setEnquireStatus("error");
            setEnquireError(getErrorMessage(err));
          }
        }}
      />
    </div>
  );
}

