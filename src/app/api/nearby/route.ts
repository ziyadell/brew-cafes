import { NextResponse, type NextRequest } from "next/server";
import { inSaudi, placesKey } from "@/lib/places";
import type { Cafe } from "@/lib/types";

/**
 * GET /api/nearby?lat=..&lng=..
 * Asks Places API (New) live for coffee shops around the visitor, ranks them
 * with the same weighted score as the curated list (on Google's 5-point scale)
 * and returns the top few. Nothing is stored: results are not cached here.
 * Without a key it answers 501 and the page falls back to the nearest city.
 */
export const dynamic = "force-dynamic";

const RADIUS_M = 6000;
const PRIOR = 20;
const TOP = 6;

type Place = {
  id: string;
  displayName?: { text: string };
  shortFormattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  businessStatus?: string;
  location?: { latitude: number; longitude: number };
  photos?: { name: string; authorAttributions?: { displayName: string; uri: string }[] }[];
};

function meters(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = (d: number) => (d * Math.PI) / 180;
  const s = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  return 2 * 6371e3 * Math.asin(Math.sqrt(s));
}

export async function GET(req: NextRequest) {
  const key = placesKey();
  if (!key) return NextResponse.json({ error: "no-key" }, { status: 501 });

  const lat = Number(req.nextUrl.searchParams.get("lat"));
  const lng = Number(req.nextUrl.searchParams.get("lng"));
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return NextResponse.json({ error: "bad-location" }, { status: 400 });
  if (!inSaudi(lat, lng)) return NextResponse.json({ error: "outside" }, { status: 422 });

  const res = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask":
        "places.id,places.displayName,places.shortFormattedAddress,places.rating,places.userRatingCount,places.googleMapsUri,places.businessStatus,places.location,places.photos",
    },
    body: JSON.stringify({
      includedTypes: ["coffee_shop", "cafe"],
      maxResultCount: 20,
      rankPreference: "POPULARITY",
      languageCode: "ar",
      regionCode: "SA",
      locationRestriction: { circle: { center: { latitude: lat, longitude: lng }, radius: RADIUS_M } },
    }),
    cache: "no-store",
  });
  if (!res.ok) return NextResponse.json({ error: "upstream", status: res.status }, { status: 502 });

  const places: Place[] = ((await res.json()).places ?? []).filter(
    (p: Place) => p.businessStatus !== "CLOSED_PERMANENTLY" && p.rating != null && p.displayName?.text,
  );
  const mean = places.length ? places.reduce((s, p) => s + (p.rating as number), 0) / places.length : 4.3;
  const weighted = (p: Place) => ((p.userRatingCount ?? 0) * (p.rating as number) + PRIOR * mean) / ((p.userRatingCount ?? 0) + PRIOR);

  const cafes: Cafe[] = places
    .sort((a, b) => weighted(b) - weighted(a))
    .slice(0, TOP)
    .map((p) => ({
      id: `g-${p.id}`,
      name: p.displayName!.text,
      ar: p.displayName!.text,
      cityId: "",
      score: p.rating,
      outOf: 5,
      reviews: p.userRatingCount,
      source: { label: "خرائط قوقل", url: p.googleMapsUri ?? "https://maps.google.com" },
      mapsUri: p.googleMapsUri,
      note: p.shortFormattedAddress,
      distance: p.location ? meters({ lat, lng }, { lat: p.location.latitude, lng: p.location.longitude }) : undefined,
      photos: (p.photos ?? []).slice(0, 3).map((ph) => ({
        src: `/api/photo?name=${encodeURIComponent(ph.name)}`,
        credit: ph.authorAttributions?.[0]?.displayName ?? "خرائط قوقل",
        href: ph.authorAttributions?.[0]?.uri ?? p.googleMapsUri ?? "https://maps.google.com",
        permission: "google" as const,
      })),
    }));

  return NextResponse.json({ cafes }, { headers: { "Cache-Control": "no-store" } });
}
