"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { apiGet } from "@/lib/api";

const INDIA_CENTER = [22.9734, 78.6569];

const MARKER_ICON = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [0, -32],
  shadowSize: [41, 41],
});

function MapViewController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center[0], center[1], zoom]);
  return null;
}

function MapClickPlacePin({ onPick }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function parsePin(latitude, longitude) {
  const lat = Number(latitude);
  const lng = Number(longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat === 0 && lng === 0) return null;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return [lat, lng];
}

function fmtCoord(n) {
  return Number(n).toFixed(6);
}

/**
 * @param {{ latitude: string; longitude: string; onChange: (next: { latitude: string; longitude: string }) => void; getAddressHints?: () => { locality?: string; city?: string; landmark?: string } }} props
 */
export default function PropertyLocationMapPicker({ latitude, longitude, onChange, getAddressHints }) {
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchErr, setSearchErr] = useState("");
  const [resultsOpen, setResultsOpen] = useState(false);
  const [places, setPlaces] = useState([]);
  const debounceRef = useRef(null);
  const abortRef = useRef(null);

  const position = useMemo(() => parsePin(latitude, longitude), [latitude, longitude]);
  const mapCenter = position ?? INDIA_CENTER;
  const mapZoom = position ? 16 : 5;

  const setPin = useCallback(
    (lat, lng) => {
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
      if (lat === 0 && lng === 0) return;
      if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return;
      onChange({ latitude: fmtCoord(lat), longitude: fmtCoord(lng) });
    },
    [onChange],
  );

  const clearPin = useCallback(() => {
    onChange({ latitude: "", longitude: "" });
    setPlaces([]);
    setResultsOpen(false);
  }, [onChange]);

  useEffect(() => {
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: MARKER_ICON.options.iconRetinaUrl,
      iconUrl: MARKER_ICON.options.iconUrl,
      shadowUrl: MARKER_ICON.options.shadowUrl,
    });
  }, []);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  async function runSearch(query) {
    const q = String(query ?? "").trim();
    if (!q) {
      setPlaces([]);
      setResultsOpen(false);
      return;
    }
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setSearching(true);
    setSearchErr("");
    try {
      const data = await apiGet(`/api/geocode/search?q=${encodeURIComponent(q)}`, {
        signal: controller.signal,
      });
      const list = Array.isArray(data?.places) ? data.places : [];
      setPlaces(list);
      setResultsOpen(list.length > 0);
      if (list.length === 0) setSearchErr("No matches — try a street or neighbourhood name.");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      setPlaces([]);
      setSearchErr("Search failed. Try again.");
    } finally {
      setSearching(false);
    }
  }

  function onSearchInputChange(value) {
    setSearch(value);
    setSearchErr("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      runSearch(value);
    }, 550);
  }

  function suggestFromAddress() {
    const h = getAddressHints?.() ?? {};
    const locality = String(h.locality ?? "").trim();
    const city = String(h.city ?? "").trim();
    const landmark = String(h.landmark ?? "").trim();
    const parts = [locality, city, landmark].filter(Boolean);
    const q = parts.length > 0 ? `${parts.join(", ")}, India` : "";
    if (!q) {
      setSearchErr("Enter locality and city first, then try again.");
      return;
    }
    setSearch(q);
    runSearch(q);
  }

  function useMyLocation() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setSearchErr("Location is not available in this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPin(pos.coords.latitude, pos.coords.longitude);
        setSearchErr("");
      },
      () => setSearchErr("Could not read your location — pick on the map instead."),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60_000 },
    );
  }

  function pickPlace(p) {
    setPin(p.lat, p.lon);
    setResultsOpen(false);
    setSearch(String(p.label || "").slice(0, 120));
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <label htmlFor="map-location-search" className="mb-1.5 block text-[13px] font-semibold text-[#475569]">
          Search map location
        </label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
          <input
            id="map-location-search"
            type="text"
            value={search}
            onChange={(e) => onSearchInputChange(e.target.value)}
            onFocus={() => places.length > 0 && setResultsOpen(true)}
            placeholder="Area, street, society, pin code…"
            autoComplete="off"
            className="min-h-11 w-full flex-1 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-[14px] text-[#111827] outline-none focus:border-[#216BFF]/45 focus:ring-2 focus:ring-[#216BFF]/15"
          />
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={() => runSearch(search)}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[#216BFF] px-4 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#1a5ae6]"
            >
              Search
            </button>
            <button
              type="button"
              onClick={suggestFromAddress}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#374151] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF]"
            >
              Use address
            </button>
            <button
              type="button"
              onClick={useMyLocation}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#374151] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF]"
            >
              My location
            </button>
            <button
              type="button"
              onClick={clearPin}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#64748B] shadow-sm transition hover:bg-[#F9FAFB]"
            >
              Clear pin
            </button>
          </div>
        </div>
        {searching ? (
          <p className="mt-2 text-[12px] font-medium text-[#64748B]">Searching…</p>
        ) : null}
        {searchErr ? <p className="mt-2 text-[12px] font-medium text-[#B45309]">{searchErr}</p> : null}

        {resultsOpen && places.length > 0 ? (
          <ul
            className="absolute mt-1 max-h-52 w-full overflow-auto rounded-xl border border-[#E8ECF2] bg-white py-1 shadow-lg"
            style={{ zIndex: 2000 }}
          >
            {places.map((p, idx) => (
              <li key={`${p.lat}-${p.lon}-${idx}`}>
                <button
                  type="button"
                  onClick={() => pickPlace(p)}
                  className="w-full px-3 py-2.5 text-left text-[13px] font-medium leading-snug text-[#374151] transition hover:bg-[#EFF6FF] hover:text-[#216BFF]"
                >
                  {p.label || `${p.lat}, ${p.lon}`}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="relative h-[280px] overflow-hidden rounded-2xl border border-[#E8ECF2] bg-[#F1F5F9] sm:h-[340px]">
        <MapContainer center={mapCenter} zoom={mapZoom} scrollWheelZoom className="h-full w-full" zoomControl>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapViewController center={mapCenter} zoom={mapZoom} />
          <MapClickPlacePin onPick={setPin} />
          {position ? (
            <Marker
              position={position}
              draggable
              icon={MARKER_ICON}
              eventHandlers={{
                dragend: (e) => {
                  const ll = e.target.getLatLng();
                  setPin(ll.lat, ll.lng);
                },
              }}
            />
          ) : null}
        </MapContainer>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] px-4 py-3">
        <div className="text-[13px] text-[#64748B]">
          {position ? (
            <span>
              Pin:{" "}
              <span className="font-mono font-semibold text-[#111827]">
                {latitude}, {longitude}
              </span>
            </span>
          ) : (
            <span>
              No pin yet — <strong className="text-[#374151]">click the map</strong> or search above (like 99acres /
              property portals).
            </span>
          )}
        </div>
        <p className="max-w-md text-[12px] leading-snug text-[#94A3B8]">
          Drag the pin to the exact tower / gate. Buyers see this on the browse map.
        </p>
      </div>
    </div>
  );
}
