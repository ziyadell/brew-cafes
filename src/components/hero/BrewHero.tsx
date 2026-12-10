"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { K } from "@/components/ui/K";
import { blurUrl, creditUrl, HERO_PHOTOS, photoSrcSet, photoUrl, UNSPLASH_URL } from "./photos";

const STEPS = [
  { tag: "الأداة", title: "كل كوب يبدأ من هنا", body: "قمع تقطير بسيط ودقيق، والباقي تفاصيل" },
  { tag: "الحبوب", title: "حبوب مختصة", body: "محمصة على أصولها، ومنها تطلع كل نكهة في الكوب" },
  { tag: "الصب", title: "صبة هادية", body: "موية حرارتها قرابة ٩٣ درجة، تنصب بحركة دائرية على مهل" },
  { tag: "التفتح", title: "لحظة التفتح", body: "تنتفخ القهوة وتطلّع غازاتها، وتبان نكهاتها" },
  { tag: "التقطير", title: "قطرة ورا قطرة", body: "يتعبى الإبريق على مهله لين يكتمل الاستخلاص" },
  { tag: "التقديم", title: "من الإبريق لكوبك", body: "جاهزة مثل ما تستاهل" },
] as const;

const N = HERO_PHOTOS.length;
const nf = new Intl.NumberFormat("ar-SA");
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

function useReducedMotion() {
  const [r, set] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => set(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);
  return r;
}

export default function BrewHero() {
  const section = useRef<HTMLElement>(null);
  const frames = useRef<(HTMLDivElement | null)[]>([]);
  const imgs = useRef<(HTMLImageElement | null)[]>([]);
  const captions = useRef<(HTMLDivElement | null)[]>([]);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const intro = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    const apply = (p: number) => {
      // Each photo owns an equal slice of the scroll; neighbours crossfade over `fade`.
      const slice = 1 / N;
      const fade = slice * 0.35;
      for (let i = 0; i < N; i++) {
        const start = i * slice;
        const end = start + slice;
        const inO = i === 0 ? 1 : seg(p, start - fade / 2, start + fade / 2);
        const outO = i === N - 1 ? 1 : 1 - seg(p, end - fade / 2, end + fade / 2);
        const o = Math.min(inO, outO);
        const f = frames.current[i];
        if (f) {
          f.style.opacity = String(o);
          f.style.visibility = o < 0.001 ? "hidden" : "visible";
        }
        // Slow camera push-in across the photo's own slice (like a dolly on a product set).
        const local = seg(p, start - fade, end + fade);
        const img = imgs.current[i];
        if (img && !reduced) img.style.transform = `scale(${1.05 - local * 0.05})`;
        const c = captions.current[i];
        if (c) {
          const co = Math.min(seg(p, start + fade * 0.4, start + fade * 1.2), i === N - 1 ? 1 : 1 - seg(p, end - fade * 1.2, end - fade * 0.4));
          c.style.opacity = String(i === 0 ? Math.min(co, seg(p, 0.035, 0.06)) || 0 : co);
          c.style.transform = `translateY(${(1 - co) * 22}px)`;
          c.style.pointerEvents = co > 0.5 ? "auto" : "none";
        }
        const d = dots.current[i];
        if (d) d.style.transform = `scaleX(${seg(p, start, end)})`;
      }
      if (intro.current) {
        const o = 1 - seg(p, 0.0, 0.04);
        intro.current.style.opacity = String(o);
        intro.current.style.transform = `translateY(${(1 - o) * -30}px)`;
        intro.current.style.visibility = o < 0.01 ? "hidden" : "visible";
      }
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      const a = Math.min(N - 1, Math.floor(p * N));
      if (a !== activeRef.current) {
        activeRef.current = a;
        setActive(a);
      }
    };
    apply(0);
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      scrub: reduced ? true : 0.8,
      onUpdate: (self) => apply(self.progress),
    });
    return () => st.kill();
  }, [reduced]);

  const credit = HERO_PHOTOS[active];

  return (
    <section id="journey" ref={section} className="relative" style={{ height: `${N * 100 + 40}svh` }} aria-label="رحلة الكوب">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-cream p-2.5 md:p-4">
        <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-espresso md:rounded-[30px]">
          {HERO_PHOTOS.map((ph, i) => (
            <div
              key={ph.id}
              ref={(el) => {
                frames.current[i] = el;
              }}
              className="absolute inset-0"
              style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden", backgroundColor: ph.color }}
            >
              {/* wide screens: the same photo, blurred, fills the frame so the sharp one
                  can sit back a little instead of being blown up to the full width */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={blurUrl(ph)}
                alt=""
                aria-hidden
                loading={i < 2 ? "eager" : "lazy"}
                decoding="async"
                className="absolute inset-0 hidden size-full scale-110 object-cover opacity-80 md:landscape:block"
              />
              <div
                className={`absolute inset-0 ${
                  ph.h > ph.w
                    ? "md:landscape:inset-x-[20%] md:landscape:[mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
                    : "md:landscape:inset-x-[6%] md:landscape:[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={(el) => {
                    imgs.current[i] = el;
                  }}
                  src={photoUrl(ph, 1600)}
                  srcSet={photoSrcSet(ph)}
                  sizes="(min-width: 768px) 60vw, 100vw"
                  alt={ph.alt}
                  width={ph.w}
                  height={ph.h}
                  loading={i < 2 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "low"}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover will-change-transform"
                  style={{ objectPosition: ph.focus, transform: "scale(1.05)" }}
                />
              </div>
              {i === 0 && <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(28,18,12,.45),transparent_45%)]" />}
            </div>
          ))}
          {/* Gentle grade for legibility, darkening only where text sits. Every photo shares it,
              so it is drawn once over all of them instead of once per photo */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(28,18,12,.72)_0%,rgba(28,18,12,.18)_38%,transparent_60%)]" />

          {/* Intro */}
          <div ref={intro} className="pointer-events-none absolute inset-x-0 top-[14%] z-10 px-6 text-center text-cream">
            <h2 className="mx-auto max-w-5xl text-[12vw] font-black leading-[1.15] md:text-[6vw]">
              من <K length={2}>الحبة</K>
              <br />
              لين الرشفة
            </h2>
          </div>
          {/* Captions */}
          {STEPS.map((s, i) => (
            <div
              key={s.tag}
              ref={(el) => {
                captions.current[i] = el;
              }}
              className="pointer-events-none absolute bottom-[8%] right-0 z-10 max-w-xl px-6 text-cream md:bottom-[10%] md:right-[5%] md:px-0"
              style={{ opacity: 0 }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-cream text-lg font-black text-deep-matcha md:size-11">
                  {nf.format(i + 1)}
                </span>
                <span className="text-lg font-bold text-sage">{s.tag}</span>
                <span aria-hidden className="h-px w-8 bg-cream/30" />
                <span className="text-sm text-cream/70">من {nf.format(STEPS.length)}</span>
              </div>
              <h2 className="text-5xl font-black leading-[1.15] md:text-7xl">
                <K length={2}>{s.title}</K>
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-cream/80 md:text-xl">{s.body}</p>
            </div>
          ))}

          {/* Chapter rail + photo credit */}
          <div className="absolute bottom-5 left-5 z-20 hidden items-center gap-1.5 md:flex" dir="ltr" aria-hidden>
            {HERO_PHOTOS.map((p, i) => (
              <span key={p.id} className="h-[2px] w-7 overflow-hidden rounded-full bg-cream/25">
                <span
                  ref={(el) => {
                    dots.current[i] = el;
                  }}
                  className="block h-full w-full origin-left bg-cream"
                  style={{ transform: "scaleX(0)" }}
                />
              </span>
            ))}
          </div>
          <p className="absolute left-5 top-5 z-20 text-[11px] text-cream/70 md:bottom-4 md:left-auto md:right-6 md:top-auto">
            تصوير{" "}
            <a href={creditUrl(credit.username)} target="_blank" rel="noreferrer" className="-my-3 inline-block py-3 underline-offset-2 hover:underline">{credit.authorAr}</a>{" "}
            على{" "}
            <a href={UNSPLASH_URL} target="_blank" rel="noreferrer" className="-my-3 inline-block py-3 underline-offset-2 hover:underline">أنسبلاش</a>
          </p>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[2px]">
          <div ref={bar} className="h-full origin-right bg-matcha" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </section>
  );
}
