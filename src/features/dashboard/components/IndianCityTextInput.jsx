"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { apiGet } from "@/lib/api";

/** Major cities — list always has suggestions even before any listings exist. */
const FALLBACK_INDIA_CITIES = [
  "Agra",
  "Ahmedabad",
  "Ajmer",
  "Aligarh",
  "Amritsar",
  "Aurangabad",
  "Bangalore",
  "Bareilly",
  "Bhopal",
  "Bhubaneswar",
  "Bikaner",
  "Chandigarh",
  "Chennai",
  "Coimbatore",
  "Cuttack",
  "Dehradun",
  "Delhi",
  "Ernakulam",
  "Faridabad",
  "Ghaziabad",
  "Goa",
  "Gwalior",
  "Guwahati",
  "Gurgaon",
  "Hyderabad",
  "Indore",
  "Jaipur",
  "Jammu",
  "Jamshedpur",
  "Jodhpur",
  "Kanpur",
  "Kochi",
  "Kolkata",
  "Kota",
  "Lucknow",
  "Ludhiana",
  "Madurai",
  "Mangalore",
  "Meerut",
  "Mumbai",
  "Mysore",
  "Nagpur",
  "Nashik",
  "Noida",
  "Patna",
  "Pune",
  "Raipur",
  "Rajkot",
  "Ranchi",
  "Salem",
  "Siliguri",
  "Srinagar",
  "Surat",
  "Thane",
  "Thiruvananthapuram",
  "Thrissur",
  "Tiruchirappalli",
  "Udaipur",
  "Vadodara",
  "Varanasi",
  "Vijayawada",
  "Visakhapatnam",
];

function mergeCityOptions(apiNames) {
  const map = new Map();
  for (const c of FALLBACK_INDIA_CITIES) {
    map.set(c.toLowerCase(), c);
  }
  for (const raw of apiNames) {
    const n = String(raw ?? "").trim();
    if (!n) continue;
    const k = n.toLowerCase();
    if (!map.has(k)) map.set(k, n.charAt(0).toUpperCase() + n.slice(1).toLowerCase());
  }
  return Array.from(map.values()).sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
}

/**
 * Free-text city + visible suggestion dropdown (merged fallback + catalog API).
 */
export default function IndianCityTextInput({
  name = "city",
  defaultValue = "",
  placeholder = "Type city or pick from list — e.g. Jaipur",
}) {
  const baseId = useId().replace(/:/g, "");
  const listboxId = `city-list-${baseId}`;
  const [value, setValue] = useState(() => String(defaultValue ?? "").trim());
  const [open, setOpen] = useState(false);
  const [apiHints, setApiHints] = useState([]);
  const wrapRef = useRef(null);

  useEffect(() => {
    setValue(String(defaultValue ?? "").trim());
  }, [defaultValue]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    apiGet("/api/catalog/cities?limit=100", { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        const rows = Array.isArray(data?.cities) ? data.cities : [];
        const names = rows
          .map((x) => (x && x.name != null ? String(x.name).trim() : ""))
          .filter(Boolean);
        setApiHints(names);
      })
      .catch(() => {
        if (!cancelled) setApiHints([]);
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const allOptions = useMemo(() => mergeCityOptions(apiHints), [apiHints]);

  const filtered = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return allOptions.slice(0, 28);
    return allOptions.filter((c) => c.toLowerCase().includes(q)).slice(0, 28);
  }, [allOptions, value]);

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => {
      const el = wrapRef.current;
      if (el && !el.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function pickCity(city) {
    setValue(city);
    setOpen(false);
  }

  return (
    <div ref={wrapRef} className="relative w-full">
      <div className="flex h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] focus-within:border-[#216BFF] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#216BFF]/15">
        <input
          type="text"
          name={name}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          className="min-h-11 w-full flex-1 rounded-l-xl border-0 bg-transparent px-3 text-[15px] font-medium text-[#111827] outline-none placeholder:font-normal placeholder:text-[#9CA3AF]"
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={open ? "Hide city list" : "Show city list"}
          className="flex w-11 shrink-0 items-center justify-center rounded-r-xl border-l border-[#E8ECF2] text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#216BFF]"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+4px)] max-h-56 overflow-auto rounded-xl border border-[#E8ECF2] bg-white py-1 shadow-lg"
          style={{ zIndex: 1200 }}
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-2.5 text-[13px] text-[#64748B]">No matches — keep typing your city.</li>
          ) : (
            filtered.map((city) => (
              <li key={city} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={value === city}
                  className="w-full px-3 py-2 text-left text-[14px] font-medium text-[#374151] transition hover:bg-[#EFF6FF] hover:text-[#216BFF]"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pickCity(city)}
                >
                  {city}
                </button>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
