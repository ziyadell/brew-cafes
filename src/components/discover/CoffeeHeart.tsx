"use client";
import { useEffect, useRef } from "react";

/**
 * A heart of spilled espresso beside the list's heading, floating like the beans
 * in the opening screen: it drifts against the scroll and, when the pointer
 * hits it, sways and settles back on a damped spring.
 */
export default function CoffeeHeart() {
  const box = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLImageElement>(null);
  const shadow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let angle = 0;
    let vel = 0;
    let lift = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (box.current) io.observe(box.current);
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || !box.current || !glass.current) return;
      const r = box.current.getBoundingClientRect();
      const k = (r.top + r.height / 2) / innerHeight - 0.5; // >0 below centre
      lift += (k * 120 - lift) * 0.12;
      vel += -angle * 0.06; // spring back to upright
      vel *= 0.9; // damping
      angle += vel;
      glass.current.style.transform = `translate3d(0, ${lift}px, 0) rotate(${angle + k * -8}deg) scale(${1 - Math.abs(k) * 0.06})`;
      if (shadow.current) shadow.current.style.transform = `translate3d(-50%, ${lift * 0.4}px, 0) scale(${1 - Math.min(0.2, Math.abs(angle) / 50)})`;
    };
    raf = requestAnimationFrame(tick);
    const nudge = (e: PointerEvent) => {
      const r = glass.current!.getBoundingClientRect();
      const side = e.clientX < r.left + r.width / 2 ? 1 : -1;
      vel += side * Math.min(4, Math.abs(e.movementX) * 0.25 + 1.2);
    };
    const el = glass.current;
    el?.addEventListener("pointerenter", nudge);
    el?.addEventListener("pointerdown", nudge);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el?.removeEventListener("pointerenter", nudge);
      el?.removeEventListener("pointerdown", nudge);
    };
  }, []);

  return (
    <div ref={box} className="pointer-events-none relative mx-auto h-[176px] w-[220px] md:mx-0 md:h-[320px] md:w-[400px]">
      {/* a soft pool of shade under the floating heart: a gradient, not a CSS filter (filters on a moving layer can paint a box on iOS) */}
      <div ref={shadow} aria-hidden className="absolute -bottom-6 left-1/2 h-10 w-[70%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(73,51,41,.22),rgba(73,51,41,0))]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={glass}
        src="/drinks/heart.png"
        alt="قهوة مسكوبة على شكل قلب"
        draggable={false}
        className="pointer-events-auto absolute inset-0 size-full select-none object-contain will-change-transform"
      />
    </div>
  );
}
