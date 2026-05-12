/** Returns a positive integer property id for API calls, or null if invalid (e.g. mock card ids). */
export function parseListingPropertyId(raw) {
  const n = typeof raw === "number" ? raw : parseInt(String(raw ?? "").trim(), 10);
  return Number.isFinite(n) && n >= 1 ? n : null;
}
