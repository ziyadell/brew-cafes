"use client";
import { useEffect, useRef } from "react";

/**
 * «المشوار», drawn: a dotted road that winds from the heading to the glass.
 * It draws itself as the section scrolls in, and a coffee bean rides along it
 * to the end, where the cup is waiting. Wide screens only; on phones the
 * heading and glass stack and there is no gap to cross.
 */
const D = "M 600 150 C 520 150, 520 60, 430 70 S 330 190, 250 160 S 150 40, 70 90 S 30 150, 20 150";

export default function RouteLine() {
  const box = useRef<HTMLDivElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const road = useRef<SVGPathElement>(null);
  const bean = useRef<SVGGElement>(null);

  useEffect(() => {
    const p = road.current;
    const m = reveal.current;
    if (!p || !m) return;
    const len = p.getTotalLength();
    m.style.strokeDasharray = `${len}`;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let shown = 0;
    let target = 0;
    const place = (k: number) => {
      m.style.strokeDashoffset = `${len * (1 - k)}`;
      const at = p.getPointAtLength(len * k);
      const ahead = p.getPointAtLength(Math.min(len, len * k + 1));
      const deg = (Math.atan2(ahead.y - at.y, ahead.x - at.x) * 180) / Math.PI;
      bean.current?.setAttribute("transform", `translate(${at.x} ${at.y}) rotate(${deg})`);
      if (bean.current) bean.current.style.opacity = k > 0.02 ? "1" : "0";
    };
    const loop = () => {
      shown += (target - shown) * 0.08;
      place(shown);
      if (Math.abs(target - shown) > 0.001) raf = requestAnimationFrame(loop);
    };
    const on = () => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      // starts as the road enters the bottom of the screen, done by the time it reaches 40% from the top
      target = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.6)));
      if (reduced) return place(1);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);

  return (
    <div ref={box} aria-hidden className="pointer-events-none relative hidden h-[220px] w-full lg:block">
      <svg viewBox="0 0 620 220" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <mask id="route-mask" maskUnits="userSpaceOnUse">
            <path ref={reveal} d={D} fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
          </mask>
        </defs>
        {/* the faint road ahead */}
        <path d={D} fill="none" stroke="#B5C4A5" strokeOpacity=".35" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {/* the road travelled so far */}
        <path ref={road} d={D} fill="none" stroke="#78936A" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" mask="url(#route-mask)" vectorEffect="non-scaling-stroke" />
        {/* start: you */}
        <circle cx="600" cy="150" r="9" fill="#344C38" />
        <circle cx="600" cy="150" r="14" fill="none" stroke="#344C38" strokeOpacity=".25" strokeWidth="2" vectorEffect="non-scaling-stroke">
          <animate attributeName="r" values="9;20;9" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values=".4;0;.4" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <text x="600" y="200" textAnchor="middle" fill="#78936A" fontSize="26" fontWeight="700">انت هنا</text>
        <text x="20" y="200" textAnchor="middle" fill="#78936A" fontSize="26" fontWeight="700">كوبك</text>
        {/* the bean on its way */}
        <g ref={bean} style={{ opacity: 0, transition: "opacity .4s" }}>
          <ellipse rx="15" ry="10" fill="#493329" />
          <path d="M -12 1 Q 0 -5 12 1" fill="none" stroke="#C9A27E" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
