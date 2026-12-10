/**
 * Server-only helpers for Google Places API (New). The key is read from the
 * environment (GOOGLE_PLACES_API_KEY) and never reaches the browser: the page
 * only talks to /api/nearby and /api/photo.
 */

export const placesKey = () => process.env.GOOGLE_PLACES_API_KEY?.trim() || null;

/** Saudi Arabia, with a margin: requests outside it are refused so the key can't be used for anything else. */
export const inSaudi = (lat: number, lng: number) => lat > 15.5 && lat < 33 && lng > 34 && lng < 56.5;

export const PHOTO_NAME = /^places\/[A-Za-z0-9_-]+\/photos\/[A-Za-z0-9_-]+$/;
