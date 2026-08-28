import type { Partner } from "./types";

/** Haversine distance in km between two lat/lng points — free, no API needed */
export function distanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function healthLabel(score: number): {
  label: string;
  color: string;
} {
  if (score >= 80) return { label: "Healthy — fast disbursal", color: "#1E7A5F" };
  if (score >= 60) return { label: "Moderate load", color: "#B8860B" };
  return { label: "High NPA / delays likely", color: "#B23A2E" };
}

export function nearestPartners(
  partners: Partner[],
  userLat: number,
  userLng: number,
  schemeId: string,
  limit = 5
) {
  return partners
    .filter((p) => p.handles_schemes.includes(schemeId))
    .map((p) => ({
      ...p,
      distance: distanceKm(userLat, userLng, p.lat, p.lng),
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit);
}
