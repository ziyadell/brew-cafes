export interface Source {
  label: string;
  url: string;
}

/** A café from the curated list in src/data/cafes.ts — every field is sourced. */
export interface Cafe {
  id: string;
  /** Original name — used for the map search link. */
  name: string;
  /** Arabic name shown on the page. */
  ar: string;
  cityId: string;
  /** Score out of 10 as published by the source (Foursquare). */
  score?: number;
  /** Number of ratings/tips the source showed next to the score. */
  reviews?: number;
  source: Source;
  /** Short location hint taken from the source (district / road). */
  note?: string;
  /** Real photos of the café itself, see src/data/cafePhotos.ts. */
  photos?: CafePhoto[];
  /** Scale of `score`: Foursquare is out of 10 (default), Google out of 5. */
  outOf?: 5 | 10;
  /** Direct Google Maps link, when the café came from the live Places search. */
  mapsUri?: string;
  /** Metres from the visitor, for live results. */
  distance?: number;
}

export interface CafePhoto {
  src: string;
  /** Who owns the photo, shown on the card. */
  credit: string;
  /** The page the photo comes from. */
  href: string;
  /** "pending" until the owner agrees; "granted" after; "google" for a Google Maps contributor's photo. */
  permission: "pending" | "granted" | "google";
  /** Stable id for a Google photo (used by the static preview's local copy). */
  key?: string;
}

export type Area =
  | { kind: "city"; cityId: string }
  | { kind: "near"; cityId: string; distance: number; live?: Cafe[] };
