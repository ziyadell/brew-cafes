"use client";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Area, Cafe } from "./types";
import { SHOWN as CAFES } from "@/data/cafes";
import { CITIES } from "./cities";
import { haversineMeters, rankCafes } from "./ranking";

export type Status = "idle" | "locating" | "done" | "denied" | "geo-error";

interface BrewState {
  area: Area | null;
  cafes: Cafe[];
  top: Cafe | undefined;
  status: Status;
  chooseCity: (cityId: string) => void;
  nearMe: () => void;
}

const Ctx = createContext<BrewState | null>(null);

export function BrewProvider({ children }: { children: ReactNode }) {
  const [area, setArea] = useState<Area | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  const chooseCity = useCallback((cityId: string) => {
    setArea({ kind: "city", cityId });
    setStatus("done");
  }, []);

  /** Location is requested only here, on click, used once, and never stored. */
  const nearMe = useCallback(() => {
    if (!("geolocation" in navigator)) return setStatus("geo-error");
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const me = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const nearest = CITIES.map((c) => ({ c, d: haversineMeters(me, c.center) })).sort((a, b) => a.d - b.d)[0];
        // Live cafés around you from our server (Places API). If the server has
        // no key or the call fails, fall back to the nearest city in the guide.
        let live: Cafe[] | undefined;
        try {
          const ctl = new AbortController();
          const t = setTimeout(() => ctl.abort(), 9000);
          const r = await fetch(`/api/nearby?lat=${me.lat.toFixed(5)}&lng=${me.lng.toFixed(5)}`, { signal: ctl.signal });
          clearTimeout(t);
          if (r.ok) {
            const j = (await r.json()) as { cafes?: Cafe[] };
            if (j.cafes?.length) live = j.cafes.map((c) => ({ ...c, cityId: nearest.c.id }));
          }
        } catch {
          /* fall back below */
        }
        setArea({ kind: "near", cityId: nearest.c.id, distance: nearest.d, live });
        setStatus("done");
      },
      (err) => setStatus(err.code === err.PERMISSION_DENIED ? "denied" : "geo-error"),
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 },
    );
  }, []);

  const cafes = useMemo(() => {
    if (!area) return [];
    if (area.kind === "near" && area.live) return area.live; // already ranked by the server
    return rankCafes(CAFES.filter((c) => c.cityId === area.cityId));
  }, [area]);
  const top = cafes[0]?.score != null ? cafes[0] : undefined;

  const value = useMemo(() => ({ area, cafes, top, status, chooseCity, nearMe }), [area, cafes, top, status, chooseCity, nearMe]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBrew() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useBrew must be used inside <BrewProvider>");
  return v;
}
