import type { Cafe } from "./types";
import { cityById } from "./cities";

export function haversineMeters(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371e3;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/**
 * Bayesian weighted score: a 9.6 from 10 tips should not automatically beat
 * a 9.3 from 1,000. Each score is pulled toward the list's mean by
 * PRIOR_REVIEWS phantom ratings. Cafés without a published count get the
 * full pull; cafés without a score (editorial picks) are ranked after.
 */
export const PRIOR_REVIEWS = 20;

export function weightedScores(cafes: Cafe[]): Map<string, number> {
  const scored = cafes.filter((c) => c.score != null);
  const mean = scored.length ? scored.reduce((s, c) => s + (c.score as number), 0) / scored.length : 9;
  const out = new Map<string, number>();
  for (const c of cafes) {
    if (c.score == null) { out.set(c.id, -1); continue; }
    const v = c.reviews ?? 0;
    out.set(c.id, (v * c.score + PRIOR_REVIEWS * mean) / (v + PRIOR_REVIEWS) + c.score * 1e-3);
  }
  return out;
}

export function rankCafes(cafes: Cafe[]): Cafe[] {
  const s = weightedScores(cafes);
  return [...cafes].sort((a, b) => (s.get(b.id) ?? -1) - (s.get(a.id) ?? -1));
}

const nf = new Intl.NumberFormat("ar-SA");
const nf1 = new Intl.NumberFormat("ar-SA", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const fmtCount = (n: number) => nf.format(n);
export const fmtScore = (n: number) => nf1.format(n);
export function fmtDistance(m: number) {
  return m < 1000 ? `${nf.format(Math.round(m / 10) * 10)} م` : `${nf.format(Math.round(m / 1000))} كم`;
}

/** Plain Google Maps search link — opens Maps, no API involved. */
export function mapsUrl(c: Cafe) {
  if (c.mapsUri) return c.mapsUri;
  const city = cityById(c.cityId);
  const q = `${c.name} ${city?.en ?? ""} Saudi Arabia`;
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: q })}`;
}
