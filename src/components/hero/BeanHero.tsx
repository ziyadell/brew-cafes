"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useBrew } from "@/lib/store";
import { SHOWN as CAFES } from "@/data/cafes";
import { CITIES } from "@/lib/cities";
import { K } from "@/components/ui/K";
import { LocateIcon } from "@/components/ui/Icons";

/**
 * Hero: real coffee beans (cut out of Unsplash photos) float around the
 * headline and the city menu. Scrolling scatters them toward the camera,
 * gathers them into a ring around one line, then lets them fall into the
 * next section. The pointer tilts the whole field (by depth) and pushes
 * nearby beans away.
 */

type Bean = {
  src: string;
  x: number; // start, % of viewport width from centre
  y: number; // start, % of viewport height from centre
  s: number; // size factor
  r: number; // start rotation (deg)
  z: number; // depth: <0.6 far (soft), 0.6–1.1 mid (sharp), >1.1 near (soft, big)
  wide?: true; // only on wide screens, where it sits in the gap between the columns
};

// Placed around the copy and the city menu, never on the headline.
const BEANS: Bean[] = [
  { src: "bean-c", x: 4, y: 36, s: 0.95, r: -20, z: 1.0, wide: true },
  { src: "pair", x: -12, y: 40, s: 1.3, r: 8, z: 0.95 },
  { src: "bean-a", x: 42, y: 40, s: 0.75, r: 40, z: 0.85 },
  { src: "bean-b", x: 0, y: -12, s: 0.5, r: -60, z: 0.75, wide: true },
  { src: "bean-c", x: -46, y: -34, s: 0.45, r: 110, z: 0.7 },
  { src: "bean-a", x: 12, y: -40, s: 0.4, r: 160, z: 0.65 },
  { src: "cluster", x: 24, y: 46, s: 1.05, r: -10, z: 0.5 },
  { src: "trio", x: -20, y: -42, s: 0.5, r: 20, z: 0.4 },
  { src: "bean-b", x: 47, y: -36, s: 0.4, r: -35, z: 0.4 },
  { src: "bean-c", x: -48, y: 14, s: 0.45, r: 75, z: 0.45 },
  { src: "bean-a", x: -44, y: 48, s: 2.0, r: -15, z: 1.5 },
  { src: "bean-b", x: 50, y: 46, s: 1.7, r: 30, z: 1.4 },
];

const COUNT: Record<string, number> = CAFES.reduce<Record<string, number>>((m, c) => ((m[c.cityId] = (m[c.cityId] ?? 0) + 1), m), {});

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const nf = new Intl.NumberFormat("ar-SA");

export default function BeanHero() {
  const { nearMe, status, chooseCity } = useBrew();
  const section = useRef<HTMLElement>(null);
  const beanEls = useRef<(HTMLDivElement | null)[]>([]);
  const head = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLParagraphElement>(null);
  const line2 = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    let target = 0;
    let prog = 0;
    const st = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => (target = s.progress),
    });

    // pointer: normalised (-1..1) plus raw px for the push-away effect
    const mouse = { nx: 0, ny: 0, x: -9999, y: -9999, sx: 0, sy: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.nx = (e.clientX / innerWidth) * 2 - 1;
      mouse.ny = (e.clientY / innerHeight) * 2 - 1;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    const push = BEANS.map(() => ({ x: 0, y: 0 }));
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (section.current) io.observe(section.current);

    let raf = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      prog += (target - prog) * (reduced ? 1 : 0.09);
      mouse.sx += (mouse.nx - mouse.sx) * 0.06;
      mouse.sy += (mouse.ny - mouse.sy) * 0.06;
      const p = prog;
      const t = (now - t0) / 1000;
      const W = innerWidth;
      const H = innerHeight;
      const narrow = W < 768;
      const RX = narrow ? W * 0.47 : Math.min(W, H) * 0.34;
      const RY = narrow ? H * 0.3 : RX * 0.9;

      const scatter = ease(seg(p, 0.02, 0.2)); // fly outward / toward camera
      const gather = ease(seg(p, 0.14, 0.45)); // form the ring
      const fall = ease(seg(p, 0.82, 1)); // drop into the next section

      BEANS.forEach((b, i) => {
        const el = beanEls.current[i];
        if (!el) return;
        const ang = (i / BEANS.length) * Math.PI * 2 - Math.PI / 2 + p * 1.4;
        const ax = (b.x / 100) * W;
        const ay = (b.y / 100) * H;
        const out = 1 + scatter * (b.z > 1.1 ? 1.4 : 0.12 + b.z * 0.25);
        const sx = ax * out;
        const sy = ay * out;
        const rx = Math.cos(ang) * RX * (0.85 + (i % 3) * 0.12);
        const ry = Math.sin(ang) * RY * (0.85 + (i % 3) * 0.12);
        let x = lerp(sx, rx, gather);
        let y = lerp(sy, ry, gather);
        x = lerp(x, x * 0.35, fall);
        y = lerp(y, y + H * (0.9 + (i % 4) * 0.12), fall);
        if (!reduced) {
          x += Math.sin(t * (0.5 + (i % 5) * 0.11) + i) * 8 * b.z - mouse.sx * 40 * b.z;
          y += Math.cos(t * (0.4 + (i % 4) * 0.13) + i * 2) * 10 * b.z - mouse.sy * 28 * b.z;
        }
        // push-away from the cursor (springy)
        const cx = W / 2 + x + push[i].x;
        const cy = H / 2 + y + push[i].y;
        const dx = cx - mouse.x;
        const dy = cy - mouse.y;
        const dist = Math.hypot(dx, dy);
        const radius = 170 * Math.max(0.6, b.s);
        let tx = 0;
        let ty = 0;
        if (dist < radius && dist > 0.1) {
          const f = (1 - dist / radius) ** 2 * 120;
          tx = (dx / dist) * f;
          ty = (dy / dist) * f;
        }
        push[i].x += (tx - push[i].x) * 0.12;
        push[i].y += (ty - push[i].y) * 0.12;
        x += push[i].x;
        y += push[i].y;

        const zoom = 1 + scatter * (b.z - 0.6) * 0.9;
        const scale = lerp(zoom, b.s > 1.2 ? 0.5 : 0.75, gather) * lerp(1, 0.8, fall);
        const rot = b.r + p * (b.z > 1 ? 120 : 300) * (i % 2 ? 1 : -1) + (push[i].x + push[i].y) * 0.3;
        const fade = b.z > 1.1 ? 1 - gather : 1;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`;
        el.style.opacity = String(fade);
      });

      const hOut = seg(p, 0.03, 0.17);
      if (head.current) {
        head.current.style.opacity = String(1 - hOut);
        head.current.style.transform = `translate3d(0, ${-hOut * 70}px, 0)`;
        head.current.style.visibility = hOut > 0.99 ? "hidden" : "visible";
      }
      // the ring line only exists once the first screen has fully left
      const gone = hOut > 0.99 ? 1 : 0;
      const l1 = gone * Math.min(seg(p, 0.2, 0.3), 1 - seg(p, 0.8, 0.9));
      const l2 = gone * Math.min(seg(p, 0.3, 0.4), 1 - seg(p, 0.8, 0.9));
      if (line1.current) {
        line1.current.style.visibility = l1 < 0.01 ? "hidden" : "visible";
        line1.current.style.opacity = String(l1);
        line1.current.style.transform = `translateY(${(1 - l1) * 30}px)`;
      }
      if (line2.current) {
        line2.current.style.visibility = l2 < 0.01 ? "hidden" : "visible";
        line2.current.style.opacity = String(l2);
        line2.current.style.transform = `translateY(${(1 - l2) * 30}px)`;
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      st.kill();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const pick = (id: string) => {
    chooseCity(id);
    go("discover");
  };

  return (
    <section id="top" ref={section} className="relative h-[280svh]" aria-label="البداية">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-cream">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {BEANS.map((b, i) => (
            <div
              key={i}
              ref={(el) => {
                beanEls.current[i] = el;
              }}
              className={`absolute left-1/2 top-1/2 will-change-transform ${b.wide ? "hidden md:block" : ""}`}
              style={{ zIndex: b.z > 1.1 ? 30 : b.z < 0.6 ? 1 : 10 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/beans/${b.src}.png`}
                alt=""
                draggable={false}
                className="block select-none"
                style={{
                  width: `calc(clamp(60px, 8vw, 140px) * ${b.s})`,
                  filter: `${b.z > 1.1 ? "blur(7px) " : b.z < 0.6 ? "blur(1.5px) " : ""}drop-shadow(0 ${16 * b.z}px ${12 * b.z}px rgba(73,51,41,${0.16 + b.z * 0.08}))`,
                }}
              />
            </div>
          ))}
        </div>

        {/* First screen: what this is, and the cities set like a café menu. */}
        <div ref={head} className="absolute inset-0 z-20 will-change-transform">
          <div className="mx-auto grid h-full max-w-[1400px] content-center gap-7 px-5 pb-6 pt-20 [@media(orientation:portrait)_and_(max-height:700px)]:content-start [@media(orientation:portrait)_and_(max-height:700px)]:gap-5 [@media(orientation:landscape)_and_(max-height:500px)]:!grid-cols-[1.3fr_1fr] [@media(orientation:landscape)_and_(max-height:500px)]:!items-center [@media(orientation:landscape)_and_(max-height:500px)]:!gap-6 [@media(orientation:landscape)_and_(max-height:500px)]:!pb-3 [@media(orientation:landscape)_and_(max-height:500px)]:!pt-14 md:grid-cols-[1.5fr_1fr] md:items-center md:gap-14 md:px-12 md:pt-24">
            <div>
              <h1 className="text-[8.8vw] font-black leading-[1.18] text-espresso md:text-[4.5vw] [@media(orientation:landscape)_and_(max-height:500px)]:!text-[4.4vw]">
                أفضل <K length={2}>مقاهي</K> مدينتك،
                <br />
                <span className="text-deep-matcha">في مكان واحد</span>
              </h1>
              <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.75] text-espresso md:mt-8 md:text-[21px] [@media(orientation:landscape)_and_(max-height:500px)]:!mt-3 [@media(orientation:landscape)_and_(max-height:500px)]:!text-[15px]">
                من الرياض لجازان، جمعنا لك المقاهي اللي حبها الناس ورجعوا لها. اختر مدينتك وشوف وين كوبك الجاي
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-9 [@media(orientation:landscape)_and_(max-height:500px)]:!mt-4">
                <button
                  onClick={() => {
                    nearMe();
                    go("discover");
                  }}
                  disabled={status === "locating"}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-deep-matcha px-6 py-3.5 text-[17px] font-bold text-cream transition duration-300 ease-brew hover:bg-matcha active:scale-[.97] md:px-7 md:py-4 md:text-lg"
                >
                  <LocateIcon className="size-5 transition duration-500 group-hover:rotate-90" /> قريب مني
                </button>
                <span className="hidden text-mocha md:inline">أو اختر مدينتك من المنيو</span>
              </div>
            </div>

            <nav aria-labelledby="menu-title" className="rounded-[26px] bg-deep-matcha p-4 text-cream md:p-8 [@media(orientation:landscape)_and_(max-height:500px)]:!p-3">
              <div className="mb-2 flex items-baseline justify-between px-2 md:mb-4 md:px-3 [@media(orientation:landscape)_and_(max-height:500px)]:!mb-1">
                <h2 id="menu-title" className="text-xl font-black md:text-3xl [@media(orientation:landscape)_and_(max-height:500px)]:!text-xl">
                  <K length={2}>منيو</K> المدن
                </h2>
                <span className="text-sm text-sage">كم مقهى</span>
              </div>
              <ul className="grid grid-cols-2 gap-x-3 md:grid-cols-1 [@media(orientation:landscape)_and_(max-height:500px)]:!grid-cols-2">
                {CITIES.map((c) => (
                  <li key={c.id}>
                    <button
                      onClick={() => pick(c.id)}
                      className="group flex w-full items-baseline justify-between gap-3 rounded-xl px-2 py-[6px] text-right transition duration-300 ease-brew hover:bg-cream hover:text-deep-matcha focus-visible:bg-cream focus-visible:text-deep-matcha md:px-3 md:py-[8px] [@media(orientation:landscape)_and_(max-height:500px)]:!py-[4px]"
                    >
                      <span className="text-[16px] font-bold transition-transform duration-300 group-hover:-translate-x-1 md:text-xl [@media(orientation:landscape)_and_(max-height:500px)]:!text-[15px]">{c.ar}</span>
                      <span className="text-[15px] tabular-nums text-sage group-hover:text-matcha md:text-lg">{nf.format(COUNT[c.id] ?? 0)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* One line, inside the ring of beans */}
        <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center px-6 text-center">
          <div>
            <p ref={line1} className="text-[13vw] font-black leading-[1.15] text-espresso md:text-[6.5vw]" style={{ opacity: 0, visibility: "hidden" }}>
              <K length={2}>حبة</K> ورا حبة
            </p>
            <p ref={line2} className="mt-3 text-[8.5vw] font-bold leading-[1.3] text-matcha md:text-[4vw]" style={{ opacity: 0, visibility: "hidden" }}>
              لين توصل لكوبك
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
