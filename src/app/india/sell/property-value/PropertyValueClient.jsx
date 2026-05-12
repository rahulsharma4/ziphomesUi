"use client";

import { useEffect, useMemo, useState } from "react";
import { apiGet, apiPost } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { useAuth } from "@/context/AuthContext";

function formatInr(n) {
  const x = Number(n);
  if (!Number.isFinite(x)) return "₹—";
  if (x >= 1e7) return `₹${(x / 1e7).toFixed(2)} Cr`;
  if (x >= 1e5) return `₹${(x / 1e5).toFixed(2)} L`;
  return `₹${Math.round(x).toLocaleString("en-IN")}`;
}

function confidenceLabel(c) {
  const n = Number(c) || 0;
  if (n >= 80) return "High";
  if (n >= 65) return "Medium";
  return "Low";
}

export default function PropertyValueClient() {
  const { hydrated, isAuthenticated } = useAuth();
  const isAuthed = hydrated && isAuthenticated;

  const [form, setForm] = useState({
    city: "",
    locality: "",
    type: "flat",
    bhk: "2",
    area: "",
    area_unit: "sqft",
  });
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!isAuthed) {
      setHistory([]);
      return;
    }
    let cancelled = false;
    const controller = new AbortController();
    apiGet("/api/property-value/quotes?limit=10", { signal: controller.signal })
      .then((res) => {
        if (cancelled) return;
        setHistory(Array.isArray(res?.items) ? res.items : []);
      })
      .catch(() => {
        if (cancelled) return;
        setHistory([]);
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [isAuthed]);

  const canSubmit = useMemo(() => {
    const area = Number(form.area);
    return Number.isFinite(area) && area > 0;
  }, [form.area]);

  async function onSubmit() {
    if (!canSubmit || status === "loading") return;
    setStatus("loading");
    setErrorMessage("");
    setResult(null);
    try {
      const payload = {
        city: form.city,
        locality: form.locality,
        type: form.type,
        bhk: form.bhk ? Number(form.bhk) : null,
        area: Number(form.area),
        area_unit: form.area_unit,
      };
      const quote = await apiPost("/api/property-value/quote", payload);
      setResult(quote);
      setStatus("success");

      if (isAuthed) {
        // Best-effort save; requires DB migration to exist.
        apiPost("/api/property-value/quotes", payload)
          .then((saved) => {
            if (saved) {
              setHistory((prev) => [saved, ...prev].slice(0, 10));
            }
          })
          .catch(() => {});
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage(getErrorMessage(err));
    }
  }

  return (
    <div className="mx-auto mt-10 max-w-[760px] text-left">
      <div className="grid gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.08)] sm:grid-cols-6">
        <label className="sm:col-span-2">
          <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#64748B]">City</span>
          <input
            value={form.city}
            onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
            placeholder="e.g. Mumbai"
            className="mt-1 h-10 w-full rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
          />
        </label>
        <label className="sm:col-span-2">
          <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#64748B]">Locality</span>
          <input
            value={form.locality}
            onChange={(e) => setForm((p) => ({ ...p, locality: e.target.value }))}
            placeholder="e.g. Andheri"
            className="mt-1 h-10 w-full rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
          />
        </label>
        <label className="sm:col-span-2">
          <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#64748B]">Type</span>
          <select
            value={form.type}
            onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
            className="mt-1 h-10 w-full rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
          >
            <option value="flat">Flat</option>
            <option value="house">House</option>
            <option value="villa">Villa</option>
            <option value="builder_floor">Builder floor</option>
            <option value="plot">Plot</option>
            <option value="pg">PG</option>
          </select>
        </label>

        <label className="sm:col-span-2">
          <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#64748B]">BHK</span>
          <select
            value={form.bhk}
            onChange={(e) => setForm((p) => ({ ...p, bhk: e.target.value }))}
            className="mt-1 h-10 w-full rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
          >
            {["", "1", "2", "3", "4", "5"].map((x) => (
              <option key={x} value={x}>
                {x ? `${x} BHK` : "Any"}
              </option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#64748B]">Area</span>
          <input
            value={form.area}
            onChange={(e) => setForm((p) => ({ ...p, area: e.target.value }))}
            placeholder="e.g. 1000"
            inputMode="decimal"
            className="mt-1 h-10 w-full rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
          />
        </label>
        <label className="sm:col-span-1">
          <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#64748B]">Unit</span>
          <select
            value={form.area_unit}
            onChange={(e) => setForm((p) => ({ ...p, area_unit: e.target.value }))}
            className="mt-1 h-10 w-full rounded-xl border border-[#E8ECF2] px-3 text-[13px] font-semibold outline-none focus:border-[#216BFF]/60"
          >
            <option value="sqft">sqft</option>
            <option value="sqm">sqm</option>
            <option value="sqyd">sqyd</option>
          </select>
        </label>

        <div className="sm:col-span-1 sm:flex sm:items-end">
          <button
            type="button"
            disabled={!canSubmit || status === "loading"}
            onClick={onSubmit}
            className="h-10 w-full rounded-xl bg-[#0052FF] px-4 text-[13px] font-extrabold text-white shadow-sm disabled:opacity-60"
          >
            {status === "loading" ? "Calculating…" : "Calculate"}
          </button>
        </div>
      </div>

      {errorMessage ? <p className="mt-3 text-[13px] font-semibold text-[#EF4444]">{errorMessage}</p> : null}

      {result ? (
        <div className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-sm ring-1 ring-black/4">
          <p className="text-[12px] font-extrabold uppercase tracking-widest text-[#64748B]">Estimated value range</p>
          <p className="mt-2 text-[26px] font-extrabold text-[#0B2A4A]">
            {formatInr(result.estimated_min)} – {formatInr(result.estimated_max)}
          </p>
          <p className="mt-2 text-[13px] font-semibold text-[#64748B]">
            Confidence: {confidenceLabel(result.confidence)} • Comparables: {Number(result.comps_count) || 0}
          </p>
          {result.notes ? <p className="mt-3 text-[13px] text-[#334155]">{String(result.notes)}</p> : null}
          {!isAuthed ? (
            <p className="mt-3 text-[12px] font-semibold text-[#64748B]">
              Log in to save this estimate in your history.
            </p>
          ) : null}
        </div>
      ) : null}

      {isAuthed && history.length > 0 ? (
        <div className="mt-6 rounded-2xl border border-[#E8ECF2] bg-white p-5 shadow-sm ring-1 ring-black/4">
          <p className="text-[12px] font-extrabold uppercase tracking-widest text-[#64748B]">Recent estimates</p>
          <ul className="mt-3 space-y-2 text-[13px]">
            {history.slice(0, 6).map((h) => (
              <li key={h.id} className="rounded-xl border border-[#EEF1F5] bg-[#FAFBFC] px-4 py-3">
                <p className="font-extrabold text-[#0B2A4A]">
                  {formatInr(h.estimated_min)} – {formatInr(h.estimated_max)}
                </p>
                <p className="mt-1 font-semibold text-[#64748B]">
                  {(h.query && h.query.city) || "India"}
                  {h.query && h.query.locality ? ` · ${h.query.locality}` : ""} • {h.query && h.query.type ? h.query.type : "property"}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] font-semibold text-[#94A3B8]">
            Note: saving requires DB migration `011_property_value_quotes.sql` to be applied.
          </p>
        </div>
      ) : null}
    </div>
  );
}

