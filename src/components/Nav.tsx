"use client";
import { useEffect, useState } from "react";
import Brand from "./ui/Brand";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    // Transparent on the cream hero; a solid cream bar once anything scrolls beneath.
    const on = () => setScrolled(scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-brew ${
        scrolled ? "bg-cream py-3" : "py-7 md:py-9"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-12">
        <a href="#top" className="flex items-baseline gap-5" aria-label="برو BREW">
          <Brand />
          <span className="hidden text-sm text-mocha lg:inline">دليل القهوة المختصة</span>
        </a>
        <div className="flex items-center gap-1 md:gap-2">
          <a href="#journey" className={`hidden rounded-full px-4 py-2 text-sm transition md:inline text-espresso/80 hover:text-espresso`}>الرحلة</a>
          <a href="#discover" className={`hidden rounded-full px-4 py-2 text-sm transition md:inline text-espresso/80 hover:text-espresso`}>المقاهي</a>
        </div>
      </nav>
    </header>
  );
}
