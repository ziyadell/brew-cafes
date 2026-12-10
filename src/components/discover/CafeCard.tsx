"use client";
import { useEffect, useRef, useState } from "react";
import type { Cafe } from "@/lib/types";
import { fmtCount, fmtDistance, fmtScore, mapsUrl } from "@/lib/ranking";
import { cityById } from "@/lib/cities";
import { PinIcon } from "@/components/ui/Icons";
import { sized } from "@/lib/photo";

const nf = new Intl.NumberFormat("ar-SA");
const RANK = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر"];
/** Short names get shop-sign size; long ones step down so they stay on two lines. */
const signSize = (name: string) => (name.length <= 8 ? "clamp(2.6rem,4.6vw,3.6rem)" : name.length <= 14 ? "clamp(2.1rem,3.6vw,2.9rem)" : "clamp(1.7rem,2.8vw,2.3rem)");

/**
 * Interactive café card:
 *  - tilts in 3D toward the pointer, with a soft light glare;
 *  - without licensed photos, its face is a typographic sign with the cafe's name;
 *  - the score counts up and its stars fill the first time it scrolls into view;
 *  - when the café has photos, moving across the face (or tapping it) flips through them.
 */
export default function CafeCard({ cafe, rank }: { cafe: Cafe; rank: number }) {
  const card = useRef<HTMLElement>(null);
  const glare = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [photo, setPhoto] = useState(0);
  // Photos are hotlinked from their source; one that fails to load is dropped
  // and, with none left, the card falls back to the name sign.
  const [broken, setBroken] = useState<string[]>([]);
  const [loaded, setLoaded] = useState<string[]>([]);
  const photos = (cafe.photos ?? []).filter((ph) => !broken.includes(ph.src));
  const cur = Math.min(photo, Math.max(0, photos.length - 1));
  const city = cityById(cafe.cityId);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShown(true), io.disconnect()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onMove = (e: React.PointerEvent) => {
    const el = card.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 9}deg) rotateY(${(px - 0.5) * 11}deg) translateY(-4px)`;
    if (glare.current) {
      glare.current.style.opacity = "1";
      glare.current.style.background = `radial-gradient(420px circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,.35), transparent 45%)`;
    }
    if (photos.length > 1) setPhoto(Math.min(photos.length - 1, Math.floor((1 - px) * photos.length)));
  };
  const onLeave = () => {
    if (card.current) card.current.style.transform = "";
    if (glare.current) glare.current.style.opacity = "0";
  };

  const tone = rank === 1 ? "bg-deep-matcha text-cream" : rank <= 3 ? "bg-sage text-deep-matcha" : "bg-beige text-espresso";

  return (
    <article
      ref={card}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group relative flex h-full flex-col overflow-hidden rounded-[26px] bg-beige/50 transition-transform duration-300 ease-out [transform-style:preserve-3d]"
    >
      <div className={`relative aspect-[4/3] overflow-hidden ${photos.length ? "bg-beige" : tone}`}>
        {photos.length ? (
          <div className="absolute inset-0" onClick={() => photos.length > 1 && setPhoto((cur + 1) % photos.length)}>
            {/* soft placeholder in the brand's beige until the photo arrives */}
            <div
              aria-hidden
              className={`absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,.45)_50%,transparent_70%)] bg-[length:200%_100%] transition-opacity duration-500 ${loaded.includes(photos[cur].src) ? "opacity-0" : "animate-[shimmer_1.4s_linear_infinite]"}`}
            />
            {photos.map((ph, i) => {
              const src = sized(ph.src);
              const on = i === cur && loaded.includes(ph.src);
              return (
                <div key={ph.src} className="absolute inset-0 transition-opacity duration-500 ease-out" style={{ opacity: on ? 1 : 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`صورة من ${cafe.ar}`}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    fetchPriority={i === 0 && rank <= 3 ? "high" : "auto"}
                    referrerPolicy="no-referrer"
                    onLoad={() => setLoaded((l) => (l.includes(ph.src) ? l : [...l, ph.src]))}
                    onError={() => setBroken((b) => [...b, ph.src])}
                    className="absolute inset-0 size-full object-cover"
                  />
                </div>
              );
            })}
            <span className="absolute right-3 top-3 z-10 rounded-full bg-cream px-3 py-1 text-sm font-bold text-espresso">{RANK[rank - 1] ?? `رقم ${nf.format(rank)}`}</span>
            {photos.length > 1 && (
              <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1">
                {photos.map((_, i) => (
                  <span key={i} className={`h-[3px] w-6 rounded-full transition ${i === cur ? "bg-cream" : "bg-cream/45"}`} />
                ))}
              </div>
            )}
            <a
              href={photos[cur].href}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-2.5 left-3 z-10 max-w-[70%] truncate rounded-full bg-espresso/70 px-2.5 py-1 text-[11px] text-cream"
            >
              {photos[cur].permission === "google" ? `تصوير ${photos[cur].credit} · خرائط قوقل` : `تصوير ${photos[cur].credit}`}
            </a>
          </div>
        ) : (
          // A typographic shop sign: the café's own name, set big. No stand-in photo.
          <div className="absolute inset-0 flex flex-col justify-between p-5 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            <span className="self-start text-sm font-bold opacity-75">{RANK[rank - 1] ?? `رقم ${nf.format(rank)}`}</span>
            <h3 className="font-black leading-[1.2]" style={{ fontSize: signSize(cafe.ar) }}>
              {cafe.ar}
            </h3>
          </div>
        )}
        <div ref={glare} className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        {photos.length > 0 && <h3 className="mb-1.5 text-[1.4rem] font-bold leading-snug text-espresso">{cafe.ar}</h3>}
        <p className="flex items-center gap-1.5 text-[15px] text-espresso">
          <PinIcon className="size-4 shrink-0" />
          {cafe.distance != null
            ? `على بعد ${fmtDistance(cafe.distance)}${cafe.note ? ` · ${cafe.note}` : ""}`
            : cafe.note
              ? `${cafe.note}، ${city?.ar}`
              : city?.ar}
        </p>
        <RatingRow cafe={cafe} play={shown} />
        <div className="mt-auto pt-5">
          <a
            href={mapsUrl(cafe)}
            target="_blank"
            rel="noreferrer"
            className="group/btn flex items-center justify-center gap-2 rounded-full bg-deep-matcha py-3 text-sm font-bold text-cream transition hover:bg-matcha"
          >
            افتحه في الخريطة
            <svg viewBox="0 0 16 16" className="size-3.5 transition-transform duration-300 group-hover/btn:-translate-x-1" aria-hidden>
              <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}

const STAR = "M12 2.6l2.82 5.72 6.31.92-4.57 4.45 1.08 6.29L12 17.01l-5.64 2.97 1.08-6.29L2.87 9.24l6.31-.92L12 2.6z";
const Star = ({ fill }: { fill: string }) => (
  <svg viewBox="0 0 24 24" className="size-[22px] shrink-0" aria-hidden>
    <path d={STAR} fill={fill} strokeLinejoin="round" stroke={fill} strokeWidth="1.2" />
  </svg>
);

/**
 * The published score, big, with five stars that fill to it as the card comes
 * into view, and how many people rated it when the source says so.
 */
function RatingRow({ cafe, play }: { cafe: Cafe; play: boolean }) {
  const [v, setV] = useState(0);
  const score = cafe.score;
  const max = cafe.outOf ?? 10;
  useEffect(() => {
    if (!play || score == null) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 1300);
      setV(score * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [play, score]);

  if (score == null) return <p className="mt-4 text-xs text-mocha">ترشيح من {cafe.source.label}</p>;
  const pct = (v / max) * 100;
  const outOf = max === 5 ? "٥" : "١٠";
  return (
    <div
      className="mt-4 flex items-center gap-4 border-t border-espresso/10 pt-4"
      aria-label={`التقييم ${fmtScore(score)} من ${outOf}${cafe.reviews != null ? ` من ${fmtCount(cafe.reviews)} تقييم` : ""} في ${cafe.source.label}`}
    >
      <div className="flex items-baseline gap-1 leading-none">
        <span className="text-[2.6rem] font-black tabular-nums text-espresso">{fmtScore(v)}</span>
        <span className="text-sm font-bold text-mocha/80">من {outOf}</span>
      </div>
      <div className="min-w-0">
        <div className="relative w-[122px]" aria-hidden>
          <div className="flex gap-[3px]">
            {[0, 1, 2, 3, 4].map((i) => <Star key={i} fill="rgba(128,96,75,.16)" />)}
          </div>
          <div className="absolute inset-y-0 right-0 overflow-hidden" style={{ width: `${pct}%` }}>
            <div className="absolute right-0 top-0 flex w-[122px] gap-[3px]">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} fill="#78936A" />)}
            </div>
          </div>
        </div>
        <p className="mt-1.5 truncate text-[13px] text-mocha">
          {cafe.reviews != null ? (
            <>
              <span className="font-bold text-espresso">{fmtCount(cafe.reviews)}</span> تقييم في {cafe.source.label}
            </>
          ) : (
            <>تقييم {cafe.source.label}</>
          )}
        </p>
      </div>
    </div>
  );
}
