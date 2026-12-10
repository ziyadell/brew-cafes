"use client";
import { useEffect } from "react";

/**
 * One observer for the whole page: any element with data-reveal gets
 * data-in (an attribute, so React re-rendering className can't take it away) the first time it scrolls into view (CSS in globals.css does the
 * motion). Elements added later — café cards after a city is picked — are
 * picked up by a MutationObserver.
 */
export default function Reveals() {
  useEffect(() => {
    // A mask line starts fully clipped, so it never counts as visible itself:
    // its parent is watched instead and lets every line inside it in.
    const waiting = new Map<Element, Element[]>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (waiting.get(e.target) ?? []).forEach((el) => el.setAttribute("data-in", ""));
          waiting.delete(e.target);
          io.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const watch = (el: Element) => {
      if (el.hasAttribute("data-in")) return;
      const by = (el as HTMLElement).dataset.reveal === "mask" && el.parentElement ? el.parentElement : el;
      const list = waiting.get(by);
      if (list) list.includes(el) || list.push(el);
      else {
        waiting.set(by, [el]);
        io.observe(by);
      }
    };
    const scan = (root: ParentNode) => root.querySelectorAll("[data-reveal]:not([data-in])").forEach(watch);
    scan(document);
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === "attributes") m.target instanceof Element && m.target.hasAttribute("data-reveal") && watch(m.target);
        else m.addedNodes.forEach((n) => n instanceof Element && (n.matches("[data-reveal]") ? watch(n) : scan(n)));
      }
    });
    // React may reuse a node and only give it the attribute, so watch attributes too
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-reveal"] });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
