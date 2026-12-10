"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useBrew } from "@/lib/store";
import { CITIES } from "@/lib/cities";
import { K } from "@/components/ui/K";
import { ArrowIcon } from "@/components/ui/Icons";

/**
 * The end of the journey: a real cup of coffee seen from above (Unsplash,
 * Mockup Graphics). Its surface is a canvas: the pointer (or a finger) pours
 * milk into it (the drawing stays until you clear it) and the cup turns a little as
 * the page scrolls. When the section first appears it pours a heart by itself,
 * which is how the visitor learns they can draw; «رشفة» pours a random design.
 * Beside it: the cities to choose from; picking one jumps to its cafés.
 */

// Coffee surface inside cup-top.png, measured from the cut-out (fractions of the image width/height).
const CX = 0.605;
const CY = 0.505;
const R = 0.315; // of width: the coffee's own edge, up to the inside of the rim
const IMG_W = 1096;
const IMG_H = 855;

export default function CupFinale() {
  const { chooseCity } = useBrew();
  const wrap = useRef<HTMLDivElement>(null);
  const cup = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sectionEl = useRef<HTMLElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [sips, setSips] = useState(0);
  const poured = useRef(false);

  const toDiscover = () => document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });

  /** One dab of milk foam at canvas coords. */
  const dab = useCallback((x: number, y: number, size: number) => {
    const c = canvas.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    const grd = g.createRadialGradient(x, y, 0, x, y, size);
    grd.addColorStop(0, "rgba(250,243,230,.95)");
    grd.addColorStop(0.55, "rgba(244,232,212,.7)");
    grd.addColorStop(1, "rgba(236,220,196,0)");
    g.fillStyle = grd;
    g.beginPath();
    g.arc(x, y, size, 0, Math.PI * 2);
    g.fill();
  }, []);

  const stroke = useCallback(
    (from: { x: number; y: number }, to: { x: number; y: number }, size: number) => {
      const d = Math.hypot(to.x - from.x, to.y - from.y);
      const n = Math.max(1, Math.ceil(d / (size * 0.35)));
      for (let i = 1; i <= n; i++) dab(from.x + ((to.x - from.x) * i) / n, from.y + ((to.y - from.y) * i) / n, size);
    },
    [dab],
  );

  // canvas size follows the coffee circle
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const fit = () => {
      const r = { width: c.offsetWidth, height: c.offsetHeight };
      const dpr = Math.min(2, devicePixelRatio || 1);
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
      c.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  /**
   * Latte art, poured a piece at a time. The first pour is always a heart; each
   * sip after that picks another design at random (never the same twice in a row).
   */
  const lastArt = useRef<Art | null>(null);
  const pourArt = useCallback((pick?: Art) => {
    const c = canvas.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    let art = pick;
    if (!art) {
      const pool = ARTS.filter((a) => a !== lastArt.current);
      art = pool[Math.floor(Math.random() * pool.length)];
    }
    lastArt.current = art;
    const ops = DESIGNS[art](c.offsetWidth);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      ops.forEach((op) => op(g, 1));
      return;
    }
    // each piece is laid down over a few frames so it "flows" in
    const FR = 5;
    let f = 0;
    const step = () => {
      const i = Math.floor(f / FR);
      if (i >= ops.length) return;
      ops[i](g, (f % FR === FR - 1) ? 1 : 0.3);
      f++;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !poured.current) {
          poured.current = true;
          setTimeout(() => pourArt("heart"), 350);
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pourArt]);

  // the green section opens from a framed card to the full width as it scrolls in
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = sectionEl.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const k = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.85)));
        const e = 1 - Math.pow(1 - k, 3);
        const side = (1 - e) * (innerWidth < 768 ? 4 : 6);
        el.style.clipPath = e >= 0.999 ? "none" : `inset(0 ${side}% 0 ${side}% round ${(1 - e) * 56}px)`;
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);

  // the cup turns a little with the scroll
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        if (!el || !cup.current) return;
        const r = el.getBoundingClientRect();
        const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1..1 around centre
        cup.current.style.transform = `rotate(${k * -28}deg) scale(${1 - Math.abs(k) * 0.06})`;
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  const local = (e: React.PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    // undo the cup's rotation so the milk lands under the pointer
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const m = /rotate\(([-\d.]+)deg\)/.exec(cup.current?.style.transform ?? "");
    const a = (-(m ? parseFloat(m[1]) : 0) * Math.PI) / 180;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const w = canvas.current!.offsetWidth;
    return { x: w / 2 + dx * Math.cos(a) - dy * Math.sin(a), y: w / 2 + dx * Math.sin(a) + dy * Math.cos(a) };
  };
  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    last.current = local(e);
    dab(last.current.x, last.current.y, canvas.current!.offsetWidth * 0.045);
  };
  const onMove = (e: React.PointerEvent) => {
    // pours only while the button (or a finger) is down, wherever it goes
    if (!last.current || e.buttons === 0) return;
    const p = local(e);
    stroke(last.current, p, canvas.current!.offsetWidth * 0.04);
    last.current = p;
  };
  const onUp = () => (last.current = null);

  /** Wipe the surface and start over with a clean coffee. */
  const clear = () => {
    const c = canvas.current;
    c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    last.current = null;
  };

  const sip = () => {
    const c = canvas.current;
    c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    setSips((n) => n + 1);
    setTimeout(() => pourArt(), 450);
  };

  return (
    <section ref={sectionEl} id="cup" aria-labelledby="cup-title" className="relative overflow-hidden bg-deep-matcha will-change-[clip-path] py-24 text-cream md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:grid-cols-[1.1fr_1fr] md:gap-16 md:px-12">
        {/* the cup */}
        <div ref={wrap} data-reveal="scale" className="relative mx-auto w-full max-w-[620px] md:order-2">
          <div className="relative" style={{ aspectRatio: `${IMG_W} / ${IMG_H}` }}>
          {/* soft shadow under the cup: a gradient, not a filter (filters on a turning layer render as a box on iOS) */}
          <div
            aria-hidden
            className="pointer-events-none absolute rounded-full bg-[radial-gradient(closest-side,rgba(14,24,16,.5),rgba(14,24,16,.18)_70%,rgba(14,24,16,0))]"
            style={{ left: `${(CX - 0.4) * 100}%`, width: "80%", top: `${(CY - (0.4 * IMG_W) / IMG_H) * 100 + 7}%`, aspectRatio: "1" }}
          />
          <div
            ref={cup}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onLostPointerCapture={onUp}
            className="absolute inset-0 cursor-crosshair select-none will-change-transform [touch-action:pan-y]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/drinks/cup-top.png"
              alt="كوب قهوة أبيض من فوق"
              draggable={false}
              className="absolute inset-0 size-full select-none"
            />
            <canvas
              ref={canvas}
              aria-label="سطح القهوة، ارسم عليه بالحليب"
              role="img"
              className="absolute touch-none rounded-full mix-blend-normal"
              style={{
                left: `${(CX - R) * 100}%`,
                top: `${CY * 100 - (R * IMG_W * 100) / IMG_H}%`,
                width: `${R * 2 * 100}%`,
                aspectRatio: "1",
              }}
            />
          </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sage">
            <span className="text-[15px]">اضغط واسحب عشان ترسم على القهوة</span>
            <div className="flex gap-2">
              <button
                onClick={clear}
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-4 py-2 text-sm font-bold text-cream transition hover:border-cream hover:bg-cream/10"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M3 12a9 9 0 1 0 3-6.7" />
                  <path d="M3 4v5h5" />
                </svg>
                امسح
              </button>
              <button onClick={sip} className="rounded-full bg-cream px-4 py-2 text-sm font-bold text-deep-matcha transition hover:bg-sage">
                رشفة{sips ? ` ${new Intl.NumberFormat("ar-SA").format(sips + 1)}` : ""}
              </button>
            </div>
          </div>
        </div>

        {/* what the cup leads to */}
        <div>
          {(
            <>
              <h2 id="cup-title" data-reveal="mask" className="text-balance text-[2.6rem] font-black leading-[1.35] md:text-6xl md:leading-[1.3]">
                كوبك جاهز، <K length={2}>وين</K> نشربه؟
              </h2>
              <p data-reveal style={{ "--d": 2 } as React.CSSProperties} className="mt-5 max-w-md text-[17px] leading-[1.75] text-cream/85">اختر مدينتك ونطلّع لك أعلى مقاهيها تقييمًا</p>
              <div className="mt-8 flex max-w-lg flex-wrap gap-2">
                {CITIES.map((c, i) => (
                  <button
                    key={c.id}
                    data-reveal
                    style={{ "--d": 3 + i * 0.6 } as React.CSSProperties}
                    onClick={() => { chooseCity(c.id); toDiscover(); }}
                    className="rounded-full bg-cream/10 px-4 py-2.5 text-[15px] font-bold transition duration-300 ease-brew hover:bg-cream hover:text-deep-matcha active:scale-[.96]"
                  >
                    {c.ar}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- latte art ---------- */

type Art = "heart" | "rosetta" | "tulip" | "swirl" | "hearts" | "flower" | "crown" | "tulip4";
const ARTS: Art[] = ["heart", "rosetta", "tulip", "swirl", "hearts", "flower", "crown", "tulip4"];
type Op = (g: CanvasRenderingContext2D, alpha: number) => void;

const FOAM = (a: number) => `rgba(249,241,227,${a})`;

/** Classic heart curve, centred on (cx, cy), w = full width. */
function heartPath(cx: number, cy: number, w: number) {
  const p = new Path2D();
  for (let i = 0; i <= 96; i++) {
    const t = (i / 96) * Math.PI * 2;
    const hx = 16 * Math.sin(t) ** 3;
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    const x = cx + (hx / 32) * w;
    const y = cy + (hy / 32) * w + w * 0.05;
    if (i) p.lineTo(x, y);
    else p.moveTo(x, y);
  }
  p.closePath();
  return p;
}

const fillPath = (p: Path2D, s: number): Op => (g, a) => {
  g.save();
  g.shadowColor = FOAM(0.85);
  g.shadowBlur = s * 0.014;
  g.fillStyle = FOAM(a * 0.95);
  g.fill(p);
  g.restore();
};

/** Carve a gap so stacked shapes stay apart (tulip layers). */
const gap = (p: Path2D, s: number): Op => (g, a) => {
  if (a < 1) return;
  g.save();
  g.globalCompositeOperation = "destination-out";
  g.lineWidth = s * 0.02;
  g.stroke(p);
  g.restore();
};

const blob = (cx: number, cy: number, rx: number, ry: number) => {
  // a heart-topped blob: round bottom, slight dip on top
  const p = new Path2D();
  p.moveTo(cx - rx, cy);
  p.bezierCurveTo(cx - rx, cy + ry * 1.25, cx + rx, cy + ry * 1.25, cx + rx, cy);
  p.bezierCurveTo(cx + rx, cy - ry * 1.1, cx + rx * 0.2, cy - ry * 1.05, cx, cy - ry * 0.55);
  p.bezierCurveTo(cx - rx * 0.2, cy - ry * 1.05, cx - rx, cy - ry * 1.1, cx - rx, cy);
  p.closePath();
  return p;
};

const DESIGNS: Record<Art, (s: number) => Op[]> = {
  // one full, clean heart, grown from small to big
  heart: (s) => [0.18, 0.28, 0.38, 0.46, 0.52].map((k) => fillPath(heartPath(s / 2, s * 0.47, s * k), s)),

  // stacked leaves, widest at the bottom, a small heart on top
  rosetta: (s) => {
    const ops: Op[] = [];
    const n = 8;
    for (let i = n - 1; i >= 0; i--) {
      const t = i / (n - 1); // 1 = bottom
      const y = s * (0.3 + 0.4 * t);
      const rx = s * (0.07 + 0.17 * Math.sin((0.25 + 0.75 * t) * Math.PI * 0.62));
      const ry = s * (0.045 + 0.05 * t);
      ops.push((g, a) => {
        g.save();
        g.shadowColor = FOAM(0.8);
        g.shadowBlur = s * 0.01;
        g.strokeStyle = FOAM(a * 0.95);
        g.lineWidth = s * (0.026 + 0.014 * t);
        g.lineCap = "round";
        g.beginPath();
        g.ellipse(s / 2, y, rx, ry, 0, Math.PI * 1.08, Math.PI * 1.92);
        g.stroke();
        g.restore();
      });
    }
    ops.push(fillPath(heartPath(s / 2, s * 0.24, s * 0.14), s));
    return ops;
  },

  // three pushed layers, the classic tulip
  tulip: (s) => {
    const b1 = blob(s / 2, s * 0.62, s * 0.24, s * 0.12);
    const b2 = blob(s / 2, s * 0.47, s * 0.18, s * 0.09);
    const b3 = heartPath(s / 2, s * 0.32, s * 0.2);
    return [fillPath(b1, s), gap(b2, s), fillPath(b2, s), gap(b3, s), fillPath(b3, s)];
  },

  // three hearts stacked, each one smaller
  hearts: (s) => {
    const ops: Op[] = [];
    [
      [0.66, 0.34],
      [0.44, 0.25],
      [0.27, 0.17],
    ].forEach(([y, w], i) => {
      const p = heartPath(s / 2, s * y, s * w);
      if (i) ops.push(gap(p, s));
      ops.push(fillPath(p, s));
    });
    return ops;
  },

  // six petals round a small centre
  flower: (s) => {
    const ops: Op[] = [];
    for (let i = 0; i < 6; i++) {
      const th = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const p = new Path2D();
      p.ellipse(s / 2 + Math.cos(th) * s * 0.17, s / 2 + Math.sin(th) * s * 0.17, s * 0.13, s * 0.075, th, 0, Math.PI * 2);
      ops.push(fillPath(p, s));
    }
    const c = new Path2D();
    c.arc(s / 2, s / 2, s * 0.07, 0, Math.PI * 2);
    ops.push(gap(c, s), fillPath(c, s));
    return ops;
  },

  // a crown of small hearts round the rim, a bigger one in the middle
  crown: (s) => {
    const ops: Op[] = [];
    for (let i = 0; i < 8; i++) {
      const th = (i / 8) * Math.PI * 2 - Math.PI / 2;
      ops.push(fillPath(heartPath(s / 2 + Math.cos(th) * s * 0.3, s / 2 + Math.sin(th) * s * 0.3, s * 0.11), s));
    }
    ops.push(fillPath(heartPath(s / 2, s * 0.48, s * 0.26), s));
    return ops;
  },

  // four pushed layers: a taller tulip
  tulip4: (s) => {
    const b1 = blob(s / 2, s * 0.68, s * 0.25, s * 0.11);
    const b2 = blob(s / 2, s * 0.55, s * 0.2, s * 0.09);
    const b3 = blob(s / 2, s * 0.43, s * 0.15, s * 0.075);
    const b4 = heartPath(s / 2, s * 0.29, s * 0.17);
    return [fillPath(b1, s), gap(b2, s), fillPath(b2, s), gap(b3, s), fillPath(b3, s), gap(b4, s), fillPath(b4, s)];
  },

  // a soft spiral, poured from the middle outwards
  swirl: (s) => {
    const ops: Op[] = [];
    const turns = 3.2;
    const N = 18;
    for (let i = 0; i < N; i++) {
      ops.push((g, a) => {
        g.save();
        g.shadowColor = FOAM(0.8);
        g.shadowBlur = s * 0.01;
        g.strokeStyle = FOAM(a * 0.92);
        g.lineWidth = s * (0.02 + 0.012 * (i / N));
        g.lineCap = "round";
        g.beginPath();
        for (let j = 0; j <= 12; j++) {
          const u = (i + j / 12) / N;
          const th = u * turns * Math.PI * 2;
          const r = s * (0.03 + 0.31 * u);
          const x = s / 2 + Math.cos(th) * r;
          const y = s / 2 + Math.sin(th) * r;
          if (j) g.lineTo(x, y);
          else g.moveTo(x, y);
        }
        g.stroke();
        g.restore();
      });
    }
    return ops;
  },
};
