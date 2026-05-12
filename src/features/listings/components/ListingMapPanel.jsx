"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, Marker, TileLayer, ZoomControl, useMap } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";

const MARKER_ICON = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [0, -32],
  shadowSize: [41, 41],
});

function toNum(raw) {
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

/** True coords missing or unusable. `(0,0)` is stored sometimes when lat/lng never set — pin lands in the Atlantic. */
function isValidCoords(lat, lng) {
  if (lat == null || lng == null) return false;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return false;
  if (lat === 0 && lng === 0) return false;
  return true;
}

function FitMapToPoints({ points }) {
  const map = useMap();
  useEffect(() => {
    if (!points.length) return;
    if (points.length === 1) {
      map.setView([points[0].lat, points[0].lng], 13);
      return;
    }
    const b = L.latLngBounds(points.map((p) => [p.lat, p.lng]));
    map.fitBounds(b, { padding: [48, 48], maxZoom: 14 });
  }, [map, points]);
  return null;
}

export default function ListingMapPanel({ listings, onOpenListing }) {
  const points = useMemo(() => {
    return (Array.isArray(listings) ? listings : [])
      .map((x) => {
        const lat = toNum(x?.latitude);
        const lng = toNum(x?.longitude);
        if (!isValidCoords(lat, lng)) return null;
        return {
          id: x?.id,
          lat,
          lng,
          title: String(x?.title || x?.cardTitle || "Listing").trim(),
          slug: x?.slug != null ? String(x.slug).trim() : "",
        };
      })
      .filter(Boolean);
  }, [listings]);

  const center = useMemo(() => {
    if (points.length === 0) return [22.9734, 78.6569]; // India centroid-ish
    const first = points[0];
    return [first.lat, first.lng];
  }, [points]);

  const initialZoom = points.length === 1 ? 13 : points.length > 1 ? 6 : 5;

  // Fix Leaflet icon missing in some bundlers (best-effort).
  useEffect(() => {
    // eslint-disable-next-line no-underscore-dangle
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: MARKER_ICON.options.iconRetinaUrl,
      iconUrl: MARKER_ICON.options.iconUrl,
      shadowUrl: MARKER_ICON.options.shadowUrl,
    });
  }, []);

  return (
    <div className="relative h-[min(72vh,720px)] w-full overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white shadow-sm ring-1 ring-black/4">
      <MapContainer
        center={center}
        zoom={initialZoom}
        scrollWheelZoom
        zoomControl={false}
        className="h-full w-full"
      >
        <ZoomControl position="bottomright" />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {points.length > 0 ? <FitMapToPoints points={points} /> : null}
        <MarkerClusterGroup chunkedLoading>
          {points.map((p) => (
            <Marker
              key={String(p.id ?? `${p.lat}-${p.lng}`)}
              position={[p.lat, p.lng]}
              icon={MARKER_ICON}
              eventHandlers={{
                click: () => {
                  onOpenListing?.(p);
                },
              }}
            />
          ))}
        </MarkerClusterGroup>
      </MapContainer>

      {points.length === 0 ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center">
          <div className="rounded-2xl border border-[#E8ECF2] bg-white/95 px-5 py-4 text-[13px] font-semibold text-[#64748B] shadow-sm">
            No map pins yet. Add latitude/longitude to listings to see them on the map.
          </div>
        </div>
      ) : null}
    </div>
  );
}

