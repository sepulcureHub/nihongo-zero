"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
const SELECTOR = "[class*=\"reveal\"],[class*=\"Reveal\"],[data-reveal]";
const SKIPPABLE = "[role=\"dialog\"],.modal,.scrim,.mn-drop,[aria-hidden=\"true\"]";
export default function RevealWatchdog() {
  const pathname = usePathname();
  useEffect(() => {
    let raf = 0;
    let frames = 0;
    let scrollHits = 0;
    const sweep = () => {
      let nodes = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
      if (!nodes.length) nodes = Array.from(document.querySelectorAll<HTMLElement>("main *"));
      for (const el of nodes) {
        if (el.closest(SKIPPABLE)) continue;
        const cs = window.getComputedStyle(el);
        if (cs.opacity !== "0" || cs.position === "fixed") continue;
        const r = el.getBoundingClientRect();
        if (r.height < 1 || r.bottom < 0 || r.top > window.innerHeight) continue;
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.transitionDelay = "0ms";
        el.style.animationDelay = "0ms";
      }
    };
    const loop = () => {
      sweep();
      frames += 1;
      if (frames < 10) raf = window.requestAnimationFrame(loop);
    };
    const onScroll = () => {
      scrollHits += 1;
      if (scrollHits <= 3) sweep();
      else window.removeEventListener("scroll", onScroll);
    };
    raf = window.requestAnimationFrame(loop);
    const timer = window.setTimeout(sweep, 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);
  return null;
}